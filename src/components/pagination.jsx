import { Button, Flex, Text } from "@chakra-ui/react";
import { BsChevronDoubleLeft, BsChevronDoubleRight, BsChevronLeft, BsChevronRight } from "react-icons/bs";
import { useSearchParams } from "react-router-dom";

export default function Pagination({ itemCount, pageSize, currentPage }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const pageCount = Math.ceil(itemCount / pageSize);
  if (pageCount <= 1) {
    return null;
  }

  const changePage = (page) => {
    searchParams.set(`page`, page.toString());
    setSearchParams(searchParams);
  };

  return (
    <Flex align={"center"} gap={"2"} mt={"2"}>
      {/* pagination text */}
      <Text fontSize={"2"}>
        Page {currentPage} of {pageCount}
      </Text>

      {/* pagination controls */}
      {/* go to first page button */}
      <Button variant={"subtle"} disabled={currentPage === 1} onClick={() => changePage(1)}>
        <BsChevronDoubleLeft />
      </Button>

      {/* go to previous page */}
      <Button variant={"surface"} disabled={currentPage === 1} onClick={() => changePage(currentPage - 1)}>
        <BsChevronLeft />
      </Button>

      {/* go to next page */}
      <Button variant={"surface"} disabled={currentPage === pageCount} onClick={() => changePage(currentPage + 1)}>
        <BsChevronRight />
      </Button>

      {/* go to last page button */}
      <Button variant={"subtle"} disabled={currentPage === pageCount} onClick={() => changePage(pageCount)}>
        <BsChevronDoubleRight />
      </Button>
    </Flex>
  );
}
