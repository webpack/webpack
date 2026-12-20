## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[4,6] {[7,8] if[10,12] ([13,14] name[14,15] )[15,16] return[17,23] ;[23,24] return[26,32] num[33,34] ;[34,35] }[36,37] )[37,38] ([38,39] name[39,40] )[40,41] ;[41,42] function[43,51] name[52,53] ([53,54] )[54,55] {[56,57] if[59,61] ([62,63] name[63,64] )[64,65] return[66,72] ;[72,73] return[75,81] ([82,83] ([83,84] )[84,85] =>[86,88] {[89,90] }[90,91] )[91,92] ([92,93] )[93,94] ;[94,95] }[96,97] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body[0]: ExpressionStatement[0,42]
    expression: CallExpression[0,41]
      callee: ArrowFunctionExpression[1,37]
        body: BlockStatement[7,37]
          body[0]: IfStatement[10,24]
            test: Identifier[14,15] name="c"
            consequent: ReturnStatement[17,24]
          body[1]: ReturnStatement[26,35]
            argument: Literal[33,34] value=1 raw="1"
      arguments: Identifier[39,40] name="a"
  body[1]: FunctionDeclaration[43,97]
    id: Identifier[52,53] name="f"
    body: BlockStatement[56,97]
      body[0]: IfStatement[59,73]
        test: Identifier[63,64] name="c"
        consequent: ReturnStatement[66,73]
      body[1]: ReturnStatement[75,95]
        argument: CallExpression[82,94]
          callee: ArrowFunctionExpression[83,91]
            body: BlockStatement[89,91]
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    if (c) return;
    return 1;
  }
)(a);
function f() {
  if (c) return;
  return (() => {})();
}
```

## prints {"mode":"minify"}: code

```
(()=>{if(c)return;return 1})(a);function f(){if(c)return;return(()=>{})()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
a,c||0;function f(){c}
```

## prints {"mode":"copy"}: code

```
(() => {
	if (c) return;
	return 1;
})(a);
function f() {
	if (c) return;
	return (() => {})();
}

```
