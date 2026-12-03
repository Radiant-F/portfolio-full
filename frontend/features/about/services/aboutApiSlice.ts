import { apiSlice } from "@/api/apiSlice";
import { AboutResponse, CreateAbout, AboutForm } from "../about";

const aboutApiSlice = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (build) => ({
    getAbout: build.query<AboutResponse[], null>({
      query: () => "/about",
      providesTags: ["About"],
      transformResponse: (response: AboutResponse[]) => {
        const sorted = response
          .map((item, index) => ({ item, index }))
          .sort(
            (a, b) => a.item.sortOrder - b.item.sortOrder || a.index - b.index,
          )
          .map(({ item }, index) => ({
            ...item,
            sortOrder: index + 1,
          }));
        return sorted;
      },
    }),
    createAbout: build.mutation<AboutResponse, CreateAbout>({
      query: (body) => ({
        url: "/about",
        method: "POST",
        body,
      }),
      invalidatesTags: ["About"],
    }),
    updateAbout: build.mutation<AboutResponse, AboutForm>({
      query: (body) => ({
        url: `/about/${body.id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["About"],
    }),
    deleteAbout: build.mutation<{ message: string }, string>({
      query: (id) => ({
        url: `/about/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["About"],
    }),
    updateAboutSorting: build.mutation<AboutResponse, AboutForm>({
      query: (body) => ({
        url: `/about/${body.id}`,
        method: "PUT",
        body: { sortOrder: body.sortOrder },
      }),
      invalidatesTags: ["About"],
    }),
  }),
});

export const {
  useGetAboutQuery,
  useCreateAboutMutation,
  useUpdateAboutMutation,
  useDeleteAboutMutation,
  useUpdateAboutSortingMutation,
} = aboutApiSlice;
