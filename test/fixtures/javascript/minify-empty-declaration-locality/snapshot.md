## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] }[16,17] name[18,25] .[25,26] name[26,29] ([29,30] string[30,35|31,34]="foo" )[35,36] ;[36,37] function[38,46] name[47,50] ([50,51] )[51,52] {[53,54] }[54,55] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body[0]: FunctionDeclaration[0,17]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[15,17]
  body[1]: ExpressionStatement[18,37]
    expression: CallExpression[18,36]
      callee: MemberExpression[18,29]
        object: Identifier[18,25] name="console"
        property: Identifier[26,29] name="log"
      arguments: Literal[30,35] value="foo" raw="\"foo\""
  body[2]: FunctionDeclaration[38,55]
    id: Identifier[47,50] name="bar"
    body: BlockStatement[53,55]
```

## prints {"mode":"beautify"}: code

```
function foo() {}
console.log("foo");
function bar() {}
```

## prints {"mode":"minify"}: code

```
function foo(){}console.log("foo");function bar(){}
```

## prints {"mode":"minify","compress":{"defaults":true,"passes":10},"mangle":false,"sourceType":"script","module":false}: code

```
function foo(){}function bar(){}console.log("foo");
```

## prints {"mode":"copy"}: code

```
function foo() {}
console.log("foo");
function bar() {}

```

## prints {"mode":"minify","compress":{"defaults":true,"passes":10},"mangle":false}: code

```
function foo(){}function bar(){}console.log("foo");
```
