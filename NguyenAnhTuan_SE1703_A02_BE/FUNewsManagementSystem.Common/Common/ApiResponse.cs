
using System.Net;

namespace FUNewsManagementSystem.Common.Common
{
    public class ApiResponse<T>
    {
        public string Message { get; set; }
        public int StatusCode { get; set; }
        public T? Data { get; set; }

        public ApiResponse()
        {

        }

        public ApiResponse(HttpStatusCode statusCode, string mesage, T? data = default)
        {
            Message = mesage;
            Data = data;
            StatusCode = (int)statusCode;
        }

        public static ApiResponse<T> Success(string message = "Success", T? data = default)
        {
            return new ApiResponse<T>(HttpStatusCode.OK, message, data);
        }

        public static ApiResponse<T> BadRequest(string message = "BadRequest")
        {
            return new ApiResponse<T>(HttpStatusCode.BadRequest, message);
        }

        public static ApiResponse<T> NotFound(string message = "Not Found")
        {
            return new ApiResponse<T>(HttpStatusCode.NotFound, message);
        }

        public static ApiResponse<T> InternalServerError(string message = "Internal ServerError")
        {
            return new ApiResponse<T>(HttpStatusCode.InternalServerError, message);
        }

        public static ApiResponse<T> Unauthorized(string message = "Unauthorized")
        {
            return new ApiResponse<T>(HttpStatusCode.Unauthorized, message);
        }

        public static ApiResponse<T> Forbidden(string message = "Forbidden")
        {
            return new ApiResponse<T>(HttpStatusCode.Forbidden, message);
        }
    }
}
