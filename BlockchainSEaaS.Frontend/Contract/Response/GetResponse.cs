
namespace Lending.Frontend.Contract.Response
{
    public class GetResponse<T>
    {
        public int totalCount { get; set; }
        public int totalPages { get; set; }
        public int currentPage { get; set; }
        public int pageSize { get; set; }
        public List<T> list { get; set; }
    }
}
