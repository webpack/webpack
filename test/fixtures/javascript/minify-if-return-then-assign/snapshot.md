## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] )[17,18] return[18,24] ;[24,25] name[26,27] =[27,28] num[28,29] ;[29,30] return[31,37] ;[37,38] }[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,40]
      body[0]: IfStatement[13,25]
        test: Identifier[16,17] name="x"
        consequent: ReturnStatement[18,25]
      body[1]: ExpressionStatement[26,30]
        expression: AssignmentExpression[26,29] operator="="
          left: Identifier[26,27] name="x"
          right: Literal[28,29] value=3 raw="3"
      body[2]: ReturnStatement[31,38]
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (x) return;
  x = 3;
  return;
}
```

## prints {"mode":"minify"}: code

```
function f(){if(x)return;x=3;return}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){x||(x=3)}
```

## prints {"mode":"copy"}: code

```
function f(){if(x)return; x=3; return; }

```
