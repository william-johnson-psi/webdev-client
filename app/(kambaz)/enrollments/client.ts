import axios from "axios";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const USERS_API = `${HTTP_SERVER}/api/users`;

export type Enrollment = { _id: string; user: string; course: string };

// userId may be "current", which the server resolves to the signed-in user.
export const findEnrollmentsForUser = async (
  userId: string = "current",
): Promise<Enrollment[]> => {
  const { data } = await axiosWithCredentials.get(
    `${USERS_API}/${userId}/enrollments`,
  );
  return data;
};

export const enrollIntoCourse = async (
  userId: string,
  courseId: string,
): Promise<Enrollment> => {
  const { data } = await axiosWithCredentials.post(
    `${USERS_API}/${userId}/courses/${courseId}`,
  );
  return data;
};

export const unenrollFromCourse = async (userId: string, courseId: string) => {
  const { data } = await axiosWithCredentials.delete(
    `${USERS_API}/${userId}/courses/${courseId}`,
  );
  return data;
};
