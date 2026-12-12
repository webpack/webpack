## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] comment[15,29|17,27|15,17]/* while[30,35] ([36,37] true[37,41] )[41,42] {[43,44] }[45,46] comment[47,56|49,54|47,49]/* var[57,60] name[61,65] ;[65,66] }[67,68] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body: FunctionDeclaration[0,68]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,68]
      body[0]: WhileStatement[30,46]
        test: Literal[37,41] value=true raw="true"
        body: BlockStatement[43,46]
      body[1]: VariableDeclaration[57,66] kind="var"
        declarations: VariableDeclarator[61,65]
          id: Identifier[61,65] name="each"
```

## prints {"mode":"beautify"}: code

```
function f() {
  while (true) {}
  var each;
}
```

## prints {"mode":"minify"}: code

```
function f(){while(true){}var each}
```

## prints {"mode":"copy"}: code

```
function f() { /* infinite */ while (true) { } /* bar */ var each; }

```
