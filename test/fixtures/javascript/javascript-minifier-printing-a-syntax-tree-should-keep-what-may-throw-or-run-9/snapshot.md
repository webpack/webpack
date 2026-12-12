## tokenizes: tokens

```
{[0,1] function[2,10] name[11,12] ([12,13] )[13,14] {[15,16] name[17,18] =[19,20] num[21,22] ;[22,23] }[24,25] name[26,27] ([27,28] name[28,29] )[29,30] ;[30,31] name[32,35] name[36,37] ;[37,38] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: BlockStatement[0,40]
    body[0]: FunctionDeclaration[2,25]
      id: Identifier[11,12] name="f"
      body: BlockStatement[15,25]
        body: ExpressionStatement[17,23]
          expression: AssignmentExpression[17,22] operator="="
            left: Identifier[17,18] name="x"
            right: Literal[21,22] value=1 raw="1"
    body[1]: ExpressionStatement[26,31]
      expression: CallExpression[26,30]
        callee: Identifier[26,27] name="t"
        arguments: Identifier[28,29] name="f"
    body[2]: VariableDeclaration[32,38] kind="let"
      declarations: VariableDeclarator[36,37]
        id: Identifier[36,37] name="x"
```

## prints {"mode":"beautify"}: code

```
{
  function f() {
    x = 1;
  }
  t(f);
  let x;
}
```

## prints {"mode":"minify"}: code

```
{function f(){x=1}t(f);let x}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
{function f(){n=1}t(f);let n}
```

## prints {"mode":"copy"}: code

```
{ function f() { x = 1; } t(f); let x; }
```
