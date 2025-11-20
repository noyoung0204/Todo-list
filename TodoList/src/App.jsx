import { useState, useEffect } from 'react'
import './App.css'

function App() {
  // --------------------------
  // useState를 사용해 상태(state) 선언
  // todos: todo 항목들을 담을 배열
  // setTodos: todos 상태를 변경할 수 있는 함수
  // 초기값을 함수로 전달해서 localStorage에서 불러온 값이 있으면 그 값을 배열로 변환하여 사용
  // 없으면 빈 배열([])로 시작
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos"); // 로컬스토리지에서 "todos"라는 key값으로 데이터 가져오기
    return saved ? JSON.parse(saved) : []; // 가져온 데이터가 있으면 문자열 → 배열로 변환(JSON.parse)
    // JSON.parse: 문자열로 저장된 배열/객체를 JS 배열/객체로 바꿔줌
  });

  // inputText: input에 입력한 값을 임시로 담는 상태
  const [inputText, setInputText] = useState("");

  // --------------------------
  // useEffect: 특정 상태가 바뀔 때 실행되는 사이드 이펙트 함수
  // 여기서는 todos가 바뀔 때마다 로컬스토리지에 todos 배열을 문자열로 변환해서 저장
  // JSON.stringify: 배열/객체를 문자열로 변환 -> 로컬스토리지는 문자열만 저장 가능
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]); // todos 배열이 바뀔 때마다 실행

  // --------------------------
  // input에 입력될 때마다 상태 업데이트
  const writeTodo = (e) => {
    setInputText(e.target.value); 
    // e.target.value: 이벤트가 발생한 HTML 요소(input)의 현재 값
    // 여기서는 사용자가 입력한 텍스트를 상태(inputText)에 반영
  }

  // --------------------------
  // form 제출 시 실행
  const addTodo = (e) => {
    e.preventDefault(); 
    // preventDefault(): form 제출 시 브라우저 새로고침 막기

    setTodos([...todos, inputText]);
    // ...todos: 기존 todos 배열 펼치기(spread operator)
    // inputText: 새로 추가할 항목
    // 즉, 기존 todos에 새 항목을 추가하여 새로운 배열 생성 후 상태 업데이트

    setInputText("");   
    // 입력창 초기화
  }

  // --------------------------
  // todos 배열을 map으로 순회하며 JSX로 변환
  // return을 사용하여 각 요소마다 화면에 보여줄 JSX를 반환
  const todoList = todos.map((todo,i) => (
    <div key={i}>
      <li>{todo}</li>
      {/* 삭제 버튼: 클릭 시 해당 인덱스(i) 제외한 배열로 todos 상태 업데이트 */}
      <button onClick={() => setTodos(todos.filter((list, a) => a !== i))}>X</button>
      {/* filter: todos 배열을 돌면서 a(현재 인덱스)가 i(삭제할 인덱스)와 다르면 배열에 남김 */}
    </div>
  ));

  // --------------------------
  // return: 화면에 렌더링할 JSX 반환
  // 함수형 컴포넌트에서 return 안의 JSX가 실제 화면에 표시됨
  return (
    <div>
      <h2>TodoList</h2>
      <form onSubmit={addTodo}>
        {/* placeholder: 입력창에 표시되는 안내문구 */}
        {/* value: input에 바인딩된 상태 값 */}
        {/* onChange: 값이 바뀔 때마다 writeTodo 함수 실행 */}
        <input
          type='text'
          placeholder='write your todo-list'
          value={inputText}
          onChange={writeTodo}
        />
      </form>
      {/* todos.map()에서 만든 JSX 배열을 화면에 렌더링 */}
      <ul>{todoList}</ul>
    </div>
  )
}

// 컴포넌트를 외부에서 import 가능하게 내보내기
export default App
