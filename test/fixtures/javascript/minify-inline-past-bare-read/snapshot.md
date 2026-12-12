## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] name[20,23] name[24,29] =[30,31] num[32,33] ;[33,34] name[36,41] ;[41,42] return[44,50] [[51,52] name[52,57] ,[57,58] name[59,64] ][64,65] ;[65,66] }[67,68] name[69,76] .[76,77] name[77,80] ([80,81] name[81,86] ([86,87] )[87,88] )[88,89] ;[89,90] end=91
```

## parses: tree

```
Program[0,91] sourceType="module"
  body[0]: FunctionDeclaration[0,68]
    id: Identifier[9,14] name="count"
    body: BlockStatement[17,68]
      body[0]: VariableDeclaration[20,34] kind="let"
        declarations: VariableDeclarator[24,33]
          id: Identifier[24,29] name="total"
          init: Literal[32,33] value=1 raw="1"
      body[1]: ExpressionStatement[36,42]
        expression: Identifier[36,41] name="total"
      body[2]: ReturnStatement[44,66]
        argument: ArrayExpression[51,65]
          elements[0]: Identifier[52,57] name="total"
          elements[1]: Identifier[59,64] name="total"
  body[1]: ExpressionStatement[69,90]
    expression: CallExpression[69,89]
      callee: MemberExpression[69,80]
        object: Identifier[69,76] name="console"
        property: Identifier[77,80] name="log"
      arguments: CallExpression[81,88]
        callee: Identifier[81,86] name="count"
```

## prints {"mode":"beautify"}: code

```
function count() {
  let total = 1;
  total;
  return [total, total];
}
console.log(count());
```

## prints {"mode":"minify"}: code

```
function count(){let total=1;total;return[total,total]}console.log(count());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function count(){return[1,1]}console.log(count());
```

## prints {"mode":"copy"}: code

```
function count() {
	let total = 1;
	total;
	return [total, total];
}
console.log(count());

```
