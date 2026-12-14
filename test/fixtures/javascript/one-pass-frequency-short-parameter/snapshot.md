## tokenizes: tokens

```
function[0,8] name[9,18] ([18,19] name[19,20] )[20,21] {[22,23] return[25,31] name[32,33] +/-[34,35] name[36,37] +/-[38,39] num[40,41] ;[41,42] }[43,44] name[45,52] .[52,53] name[53,56] ([56,57] name[57,66] ([66,67] num[67,68] )[68,69] )[69,70] ;[70,71] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body[0]: FunctionDeclaration[0,44]
    id: Identifier[9,18] name="calculate"
    params: Identifier[19,20] name="a"
    body: BlockStatement[22,44]
      body: ReturnStatement[25,42]
        argument: BinaryExpression[32,41] operator="+"
          left: BinaryExpression[32,37] operator="+"
            left: Identifier[32,33] name="a"
            right: Identifier[36,37] name="a"
          right: Literal[40,41] value=2 raw="2"
  body[1]: ExpressionStatement[45,71]
    expression: CallExpression[45,70]
      callee: MemberExpression[45,56]
        object: Identifier[45,52] name="console"
        property: Identifier[53,56] name="log"
      arguments: CallExpression[57,69]
        callee: Identifier[57,66] name="calculate"
        arguments: Literal[67,68] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function calculate(a) {
  return a + a + 2;
}
console.log(calculate(3));
```

## prints {"mode":"minify"}: code

```
function calculate(a){return a+a+2}console.log(calculate(3));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
function calculate(c){return c+c+2}console.log(calculate(3));
```

## prints {"mode":"copy"}: code

```
function calculate(a) {
	return a + a + 2;
}
console.log(calculate(3));

```
