## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] {[11,12] name[13,14] }[15,16] ,[16,17] [[18,19] name[19,20] ][20,21] ,[21,22] name[23,24] =[25,26] num[27,28] ,[28,29] ...[30,33] name[33,37] )[37,38] {[39,40] return[41,47] name[48,49] +/-[50,51] name[52,53] +/-[54,55] name[56,57] ;[57,58] }[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: FunctionDeclaration[0,60]
    id: Identifier[9,10] name="f"
    params[0]: ObjectPattern[11,16]
      properties: Property[13,14] shorthand kind="init"
        key: Identifier[13,14] name="a"
        value: Identifier[13,14] name="a"
    params[1]: ArrayPattern[18,21]
      elements: Identifier[19,20] name="b"
    params[2]: AssignmentPattern[23,28]
      left: Identifier[23,24] name="c"
      right: Literal[27,28] value=1 raw="1"
    params[3]: RestElement[30,37]
      argument: Identifier[33,37] name="rest"
    body: BlockStatement[39,60]
      body: ReturnStatement[41,58]
        argument: BinaryExpression[48,57] operator="+"
          left: BinaryExpression[48,53] operator="+"
            left: Identifier[48,49] name="a"
            right: Identifier[52,53] name="b"
          right: Identifier[56,57] name="c"
```

## prints {"mode":"beautify"}: code

```
function f({ a }, [b], c = 1, ...rest) {
  return a + b + c;
}
```

## prints {"mode":"minify"}: code

```
function f({a},[b],c=1,...rest){return a+b+c}
```

## prints {"mode":"copy"}: code

```
function f({ a }, [b], c = 1, ...rest) { return a + b + c; }
```
