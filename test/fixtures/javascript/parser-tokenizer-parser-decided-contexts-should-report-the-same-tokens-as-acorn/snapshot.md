## tokenizes: tokens

```
name[0,1] =[2,3] name[4,9] function[10,18] ([19,20] )[20,21] {[22,23] }[23,24] error[26,55]:malformed-reg-exp-flags end=26
```

## parses: tree

```
Program[0,56] sourceType="module"
  body[0]: ExpressionStatement[0,29]
    expression: AssignmentExpression[0,28] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,28] operator="/"
        left: FunctionExpression[4,24] async
          body: BlockStatement[22,24]
        right: Literal[27,28] value=2 raw="2"
  body[1]: FunctionDeclaration[30,51] async
    id: Identifier[45,46] name="f"
    body: BlockStatement[49,51]
  body[2]: ExpressionStatement[52,56]
    expression: Literal[52,56] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
x = async function () {} / 2;
async function f() {}
/re/;
```

## prints {"mode":"minify"}: code

```
x=async function(){}/2;async function f(){}/re/;
```

## prints {"mode":"copy"}: code

```
x = async function () {} / 2; async function f() {} /re/
```
