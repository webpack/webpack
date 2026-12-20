## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] {[11,12] name[13,14] =[15,16] num[17,18] ,[18,19] name[20,21] =[22,23] name[24,25] }[26,27] =[28,29] {[30,31] }[31,32] ,[32,33] name[34,35] =[36,37] name[38,39] )[39,40] {[41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    params[0]: AssignmentPattern[11,32]
      left: ObjectPattern[11,27]
        properties[0]: Property[13,18] shorthand kind="init"
          key: Identifier[13,14] name="a"
          value: AssignmentPattern[13,18]
            left: Identifier[13,14] name="a"
            right: Literal[17,18] value=1 raw="1"
        properties[1]: Property[20,25] shorthand kind="init"
          key: Identifier[20,21] name="b"
          value: AssignmentPattern[20,25]
            left: Identifier[20,21] name="b"
            right: Identifier[24,25] name="a"
      right: ObjectExpression[30,32]
    params[1]: AssignmentPattern[34,39]
      left: Identifier[34,35] name="c"
      right: Identifier[38,39] name="b"
    body: BlockStatement[41,43]
```

## prints {"mode":"beautify"}: code

```
function f({ a = 1, b = a } = {}, c = b) {}
```

## prints {"mode":"minify"}: code

```
function f({a=1,b=a}={},c=b){}
```
