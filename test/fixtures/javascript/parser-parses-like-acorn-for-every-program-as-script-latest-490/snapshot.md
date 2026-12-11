## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[15,20] name[21,22] =[23,24] num[25,26] ;[26,27] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,29]
      body[0]: ExpressionStatement[15,20]
        expression: Identifier[15,20] name="using"
      body[1]: ExpressionStatement[21,27]
        expression: AssignmentExpression[21,26] operator="="
          left: Identifier[21,22] name="x"
          right: Literal[25,26] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  using;
  x = 1;
}
```

## prints {"mode":"minify"}: code

```
function f(){using;x=1}
```

## prints {"mode":"copy"}: code

```
function f() { using
x = 1; }
```
