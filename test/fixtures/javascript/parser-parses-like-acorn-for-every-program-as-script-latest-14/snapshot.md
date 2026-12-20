## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] =[16,17] num[18,19] ,[19,20] ...[21,24] name[24,28] )[28,29] {[30,31] return[32,38] name[39,40] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: AssignmentPattern[14,19]
      left: Identifier[14,15] name="b"
      right: Literal[18,19] value=1 raw="1"
    params[2]: RestElement[21,28]
      argument: Identifier[24,28] name="rest"
    body: BlockStatement[30,42]
      body: ReturnStatement[32,40]
        argument: Identifier[39,40] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(a, b = 1, ...rest) {
  return a;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b=1,...rest){return a}
```

## prints {"mode":"copy"}: code

```
function f(a, b = 1, ...rest) { return a }
```
