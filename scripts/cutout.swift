// Writes a black and white mask of the people in a photo.
// Usage: swift cutout.swift photo.jpg mask.png
import CoreImage
import Foundation
import Vision

let input = URL(fileURLWithPath: CommandLine.arguments[1])
let output = URL(fileURLWithPath: CommandLine.arguments[2])
let request = VNGeneratePersonSegmentationRequest()
request.qualityLevel = .accurate
request.outputPixelFormat = kCVPixelFormatType_OneComponent8
try VNImageRequestHandler(url: input).perform([request])
let mask = CIImage(cvPixelBuffer: request.results!.first!.pixelBuffer)
try CIContext().writePNGRepresentation(
  of: mask, to: output, format: .L8, colorSpace: CGColorSpace(name: CGColorSpace.linearGray)!)
