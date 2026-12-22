## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[16,17] if[18,20] ([21,22] name[22,23] ==/!=/===/!==[24,26] name[27,28] )[28,29] return[30,36] ;[36,37] name[38,39] ([39,40] !/~[40,41] name[41,42] ?[43,44] num[45,46] :[47,48] num[49,50] ,[50,51] name[52,53] ==/!=/===/!==[54,57] name[58,59] ?[60,61] name[62,63] :[64,65] !/~[66,67] num[67,68] )[68,69] }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: FunctionDeclaration[0,71]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[16,71]
      body[0]: IfStatement[18,37]
        test: BinaryExpression[22,28] operator="=="
          left: Identifier[22,23] name="a"
          right: Identifier[27,28] name="b"
        consequent: ReturnStatement[30,37]
      body[1]: ExpressionStatement[38,69]
        expression: CallExpression[38,69]
          callee: Identifier[38,39] name="g"
          arguments[0]: ConditionalExpression[40,50]
            test: UnaryExpression[40,42] prefix operator="!"
              argument: Identifier[41,42] name="c"
            consequent: Literal[45,46] value=1 raw="1"
            alternate: Literal[49,50] value=2 raw="2"
          arguments[1]: ConditionalExpression[52,68]
            test: BinaryExpression[52,59] operator="==="
              left: Identifier[52,53] name="a"
              right: Identifier[58,59] name="b"
            consequent: Identifier[62,63] name="x"
            alternate: UnaryExpression[66,68] prefix operator="!"
              argument: Literal[67,68] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a == b) return;
  g(!c ? 1 : 2, a === b ? x : !0);
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a==b)return;g(!c?1:2,a===b?x:!0)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"source":"a.js"}: code

```
function f(a,b){a==b||g(c?2:1,a!==b||x)}
```

## prints {"mode":"copy"}: code

```
function f(a, b){ if (a == b) return; g(!c ? 1 : 2, a === b ? x : !0) }
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(a,b){a==b||g(c?2:1,a!==b||x)}
```
