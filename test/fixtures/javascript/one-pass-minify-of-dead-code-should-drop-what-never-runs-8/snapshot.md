## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] var[15,18] name[19,20] ;[20,21] var[22,25] name[26,27] =[28,29] ([30,31] name[31,32] =[33,34] num[35,36] ,[36,37] num[38,39] )[39,40] }[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,42]
      body[0]: VariableDeclaration[15,21] kind="var"
        declarations: VariableDeclarator[19,20]
          id: Identifier[19,20] name="a"
      body[1]: VariableDeclaration[22,40] kind="var"
        declarations: VariableDeclarator[26,40]
          id: Identifier[26,27] name="b"
          init: SequenceExpression[31,39]
            expressions[0]: AssignmentExpression[31,36] operator="="
              left: Identifier[31,32] name="a"
              right: Literal[35,36] value=1 raw="1"
            expressions[1]: Literal[38,39] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a;
  var b = (a = 1, 2);
}
```

## prints {"mode":"minify"}: code

```
function f(){var a;var b=(a=1,2)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){}
```

## prints {"mode":"copy"}: code

```
function f() { var a; var b = (a = 1, 2) }

```
