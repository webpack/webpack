## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] ,[15,16] name[17,18] )[18,19] {[20,21] return[23,29] [[30,31] name[31,32] *[33,34] ([35,36] name[36,37] %[38,39] name[40,41] )[41,42] ,[42,43] num[44,45] *[46,47] ([48,49] name[49,50] /[51,52] name[53,54] )[54,55] ,[55,56] name[57,58] *[59,60] ([61,62] name[62,63] *[64,65] name[66,67] )[67,68] *[69,70] num[71,72] ,[72,73] name[74,75] *[76,77] ([78,79] name[79,80] +/-[81,82] name[83,84] )[84,85] ,[85,86] name[87,88] *[89,90] ([91,92] name[92,93] /[94,95] name[96,97] )[97,98] ][98,99] ;[99,100] }[101,102] function[103,111] name[112,113] ([113,114] name[114,115] ,[115,116] name[117,118] ,[118,119] name[120,121] )[121,122] {[123,124] name[126,127] =[128,129] name[130,131] ;[131,132] return[134,140] name[141,142] *[143,144] ([145,146] name[146,147] /[148,149] name[150,151] )[151,152] ;[152,153] }[154,155] function[156,164] name[165,166] ([166,167] name[167,168] ,[168,169] name[170,171] )[171,172] {[173,174] return[176,182] name[183,184] *[185,186] ([187,188] name[188,189] /[190,191] name[192,193] )[193,194] ;[194,195] name[197,200] name[201,202] =[203,204] num[205,206] ;[206,207] }[208,209] end=210
```

## parses: tree

```
Program[0,210] sourceType="module"
  body[0]: FunctionDeclaration[0,102]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    params[2]: Identifier[17,18] name="c"
    body: BlockStatement[20,102]
      body: ReturnStatement[23,100]
        argument: ArrayExpression[30,99]
          elements[0]: BinaryExpression[31,42] operator="*"
            left: Identifier[31,32] name="a"
            right: BinaryExpression[36,41] operator="%"
              left: Identifier[36,37] name="b"
              right: Identifier[40,41] name="c"
          elements[1]: BinaryExpression[44,55] operator="*"
            left: Literal[44,45] value=2 raw="2"
            right: BinaryExpression[49,54] operator="/"
              left: Identifier[49,50] name="b"
              right: Identifier[53,54] name="c"
          elements[2]: BinaryExpression[57,72] operator="*"
            left: BinaryExpression[57,68] operator="*"
              left: Identifier[57,58] name="a"
              right: BinaryExpression[62,67] operator="*"
                left: Identifier[62,63] name="b"
                right: Identifier[66,67] name="c"
            right: Literal[71,72] value=2 raw="2"
          elements[3]: BinaryExpression[74,85] operator="*"
            left: Identifier[74,75] name="a"
            right: BinaryExpression[79,84] operator="+"
              left: Identifier[79,80] name="b"
              right: Identifier[83,84] name="c"
          elements[4]: BinaryExpression[87,98] operator="*"
            left: Identifier[87,88] name="x"
            right: BinaryExpression[92,97] operator="/"
              left: Identifier[92,93] name="b"
              right: Identifier[96,97] name="c"
  body[1]: FunctionDeclaration[103,155]
    id: Identifier[112,113] name="g"
    params[0]: Identifier[114,115] name="a"
    params[1]: Identifier[117,118] name="b"
    params[2]: Identifier[120,121] name="c"
    body: BlockStatement[123,155]
      body[0]: ExpressionStatement[126,132]
        expression: AssignmentExpression[126,131] operator="="
          left: Identifier[126,127] name="a"
          right: Identifier[130,131] name="c"
      body[1]: ReturnStatement[134,153]
        argument: BinaryExpression[141,152] operator="*"
          left: Identifier[141,142] name="a"
          right: BinaryExpression[146,151] operator="/"
            left: Identifier[146,147] name="b"
            right: Identifier[150,151] name="c"
  body[2]: FunctionDeclaration[156,209]
    id: Identifier[165,166] name="h"
    params[0]: Identifier[167,168] name="b"
    params[1]: Identifier[170,171] name="c"
    body: BlockStatement[173,209]
      body[0]: ReturnStatement[176,195]
        argument: BinaryExpression[183,194] operator="*"
          left: Identifier[183,184] name="a"
          right: BinaryExpression[188,193] operator="/"
            left: Identifier[188,189] name="b"
            right: Identifier[192,193] name="c"
      body[1]: VariableDeclaration[197,207] kind="let"
        declarations: VariableDeclarator[201,206]
          id: Identifier[201,202] name="a"
          init: Literal[205,206] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a, b, c) {
  return [a * (b % c), 2 * (b / c), a * (b * c) * 2, a * (b + c), x * (b / c)];
}
function g(a, b, c) {
  a = c;
  return a * (b / c);
}
function h(b, c) {
  return a * (b / c);
  let a = 1;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b,c){return[a*(b%c),2*(b/c),a*(b*c)*2,a*(b+c),x*(b/c)]}function g(a,b,c){a=c;return a*(b/c)}function h(b,c){return a*(b/c);let a=1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(a,b,c){return[b%c*a,b/c*2,b*c*a*2,a*(b+c),x*(b/c)]}function g(a,b,c){return c*(b/c)}function h(b,c){return a*(b/c);let a=1}
```

## prints {"mode":"copy"}: code

```
function f(a, b, c) {
	return [a * (b % c), 2 * (b / c), a * (b * c) * 2, a * (b + c), x * (b / c)];
}
function g(a, b, c) {
	a = c;
	return a * (b / c);
}
function h(b, c) {
	return a * (b / c);
	let a = 1;
}

```
