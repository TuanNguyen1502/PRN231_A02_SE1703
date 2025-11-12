using System.Collections.Generic;

namespace FUNewsManagementSystem.Common.Common
{
    public class PageResult<T>
    {
        public int PageCurrent { get; set; }
        public int PageSize { get; set; }
        public int Total { get; set; }
        public IEnumerable<T> Data { get; set; }
    }
}
