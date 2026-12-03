using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Configuration;

namespace Pigeon.Api.Services
{
    public class UploadStorage
    {
        public string RootPath { get; }

        public string PostsPath =>
            Path.Combine(RootPath, "posts");

        public string ProfilesPath =>
            Path.Combine(RootPath, "profiles");

        public UploadStorage(
            IWebHostEnvironment environment,
            IConfiguration configuration)
        {
            var configuredPath = configuration["Storage:UploadsPath"];

            RootPath = string.IsNullOrWhiteSpace(configuredPath)
                ? Path.Combine(environment.WebRootPath, "uploads")
                : configuredPath;

            Directory.CreateDirectory(RootPath);
            Directory.CreateDirectory(PostsPath);
            Directory.CreateDirectory(ProfilesPath);
        }
    }
}