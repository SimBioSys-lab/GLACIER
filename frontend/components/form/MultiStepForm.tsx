"use client"

import React, { forwardRef } from "react"
import { AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import StepIndicator from "./StepIndicator"
import StepOne from "./StepOne"
import StepTwo from "./StepTwo"
import { useFormState } from "@/hooks/useFormState"
import { useSubmissionStatus } from "@/hooks/useSubmissionStatus"
import SubmissionService from "@/services/submissionService"

interface MultiStepFormProps {
  showForm: boolean
  onSubmitSuccess: (jobIds: string[], azureUrl?: string) => void
  onSubmitError: (error: string) => void
}

const MultiStepForm = forwardRef<HTMLDivElement, MultiStepFormProps>(
  ({ showForm, onSubmitSuccess, onSubmitError }, ref) => {
    const {
      currentStep,
      files,
      folderConfigs,
      formData,
      setFiles,
      updateFolderConfig,
      setFormData,
      nextStep,
      prevStep,
      resetForm,
      canProceedToNextStep,
      canSubmit,
    } = useFormState()

    const { isSubmitting, isSubmitted, setIsSubmitting } = useSubmissionStatus()

    const handleSubmit = async () => {
      setIsSubmitting(true)
      
      try {
        // Ensure we have folder configs before submitting
        if (folderConfigs.length === 0) {
          throw new Error('No folders to process. Please upload files first.')
        }
        
        const response = await SubmissionService.submit({
          files,
          folderConfigs,
          formData,
        })
        
        setIsSubmitting(false)
        console.log('Submission response:', response)
        console.log('Azure URL from response:', response.azure_folder_url)
        onSubmitSuccess(response.job_ids, response.azure_folder_url)
        
        // Reset form after success
        setTimeout(() => {
          resetForm()
          window.scrollTo({ top: 0, behavior: "smooth" })
        }, 5000)
      } catch (error: any) {
        console.error('Error submitting form:', error)
        setIsSubmitting(false)
        onSubmitError(error.message || 'An unknown error occurred')
      }
    }

    return (
      <section ref={ref} className="relative min-h-screen bg-white">
        <div className="container mx-auto px-6 py-16">
          <div
            className={`w-full max-w-4xl mx-auto transition-opacity duration-300 ${
              showForm ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Card className="bg-white/80 backdrop-blur-sm border border-[#1A1A1A]/10 rounded-2xl shadow-xl">
              <CardContent className="p-8">
                {/* Step Indicator */}
                <StepIndicator currentStep={currentStep} />

                {/* Form Content - Only keep essential animations for step transitions */}
                <AnimatePresence mode="wait">
                  {currentStep === 1 && (
                    <StepOne
                      files={files}
                      folderConfigs={folderConfigs}
                      onFilesChange={setFiles}
                      updateFolderConfig={updateFolderConfig}
                      onFormDataChange={setFormData}
                    />
                  )}
                  {currentStep === 2 && (
                    <StepTwo
                      formData={formData}
                      onFormDataChange={setFormData}
                    />
                  )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-12">
                  <Button
                    type="button"
                    variant="outline"
                    aria-label="Previous: upload files"
                    onClick={prevStep}
                    disabled={currentStep === 1 || isSubmitting}
                    className="bg-[#1A1A1A]/10 border border-[#1A1A1A]/20 text-[#1A1A1A] hover:bg-[#1A1A1A]/20 disabled:opacity-50 px-6 py-3"
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>

                  {currentStep < 2 ? (
                    <Button
                      type="button"
                      onClick={nextStep}
                      disabled={!canProceedToNextStep()}
                      className="bg-[#1A1A1A] text-white hover:bg-[#1A1A1A]/90 px-6 py-3 disabled:opacity-50"
                      title={
                        files.length === 0 
                          ? "Please upload at least one file" 
                          : !canProceedToNextStep()
                          ? "All folders must have required files (PDB, ALI, glyc.dat, input.dat)"
                          : ""
                      }
                    >
                      Next
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      onClick={handleSubmit}
                      disabled={isSubmitting || folderConfigs.length === 0}
                      className="px-12 py-4 bg-[#1A1A1A] hover:bg-[#1A1A1A]/90 text-white rounded-lg font-medium transition-all duration-300 shadow-lg disabled:opacity-50"
                      title={folderConfigs.length === 0 ? "Please go back and upload files first" : ""}
                    >
                      {isSubmitting ? "Submitting..." : isSubmitted ? "Form Successfully Submitted!" : "Submit"}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    )
  }
)

MultiStepForm.displayName = 'MultiStepForm'

export default MultiStepForm
