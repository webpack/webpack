## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] num[14,15] ;[15,16] comment[17,27|19,27|17,19]// const[28,33] name[34,40] =[41,42] name[43,50] .[50,51] name[51,54] ([54,55] string[55,63|56,62]="second" ,[63,64] name[65,70] )[70,71] ;[71,72] name[73,80] .[80,81] name[81,84] ([84,85] name[85,91] )[91,92] ;[92,93] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,11] name="first"
      init: Literal[14,15] value=1 raw="1"
  body[1]: VariableDeclaration[28,72] kind="const"
    declarations: VariableDeclarator[34,71]
      id: Identifier[34,40] name="second"
      init: CallExpression[43,71]
        callee: MemberExpression[43,54]
          object: Identifier[43,50] name="console"
          property: Identifier[51,54] name="log"
        arguments[0]: Literal[55,63] value="second" raw="\"second\""
        arguments[1]: Identifier[65,70] name="first"
  body[2]: ExpressionStatement[73,93]
    expression: CallExpression[73,92]
      callee: MemberExpression[73,84]
        object: Identifier[73,80] name="console"
        property: Identifier[81,84] name="log"
      arguments: Identifier[85,91] name="second"
```

## prints {"mode":"beautify"}: code

```
const first = 1;
const second = console.log("second", first);
console.log(second);
```

## prints {"mode":"minify"}: code

```
const first=1;const second=console.log("second",first);console.log(second);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false}: code

```
const first=1;//! INLINE
const second=console.log("second",1);console.log(second);
```

## prints {"mode":"copy"}: code

```
const first = 1; //! INLINE
const second = console.log("second", first);
console.log(second);

```

## prints {"mode":"minify","compress":{"directives":false},"mangle":false,"module":false}: code

```
const first=1;//! INLINE
const second=console.log("second",1);console.log(second);
```

## prints {"mode":"minify","compress":{"directives":false},"mangle":true,"module":false}: code

```
const first=1;//! INLINE
const second=console.log("second",1);console.log(second);
```

## prints {"mode":"minify","compress":{"join_vars":false},"mangle":false,"module":false}: code

```
const first=1;//! INLINE
const second=console.log("second",1);console.log(second);
```

## prints {"mode":"minify","compress":{"join_vars":false},"mangle":true,"module":false}: code

```
const first=1;//! INLINE
const second=console.log("second",1);console.log(second);
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
const first=1;//! INLINE
const second=console.log("second",first);console.log(second);
```

## prints {"mode":"minify","compress":false,"mangle":true,"module":false}: code

```
const first=1;//! INLINE
const second=console.log("second",first);console.log(second);
```
