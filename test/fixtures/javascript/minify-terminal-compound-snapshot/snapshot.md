## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] )[12,13] {[14,15] var[17,20] name[21,22] =[23,24] name[25,26] ;[26,27] name[29,30] _=[31,33] name[34,35] ;[35,36] }[37,38] function[39,47] name[48,50] ([50,51] name[51,52] )[52,53] {[54,55] name[57,58] _=[59,62] name[63,64] ;[64,65] }[66,67] function[68,76] name[77,79] ([79,80] name[80,81] )[81,82] {[83,84] ++/--[86,88] name[88,89] ;[89,90] }[91,92] function[93,101] name[102,104] ([104,105] )[105,106] {[107,108] var[110,113] name[114,115] =[116,117] name[118,119] ;[119,120] return[122,128] ([129,130] name[130,131] _=[132,134] name[135,136] )[136,137] ;[137,138] }[139,140] function[141,149] name[150,152] ([152,153] name[153,154] )[154,155] {[156,157] name[159,160] ([160,161] ([161,162] name[162,163] _=[164,166] name[167,168] )[168,169] )[169,170] ;[170,171] }[172,173] end=174
```

## parses: tree

```
Program[0,174] sourceType="module"
  body[0]: FunctionDeclaration[0,38]
    id: Identifier[9,11] name="f1"
    body: BlockStatement[14,38]
      body[0]: VariableDeclaration[17,27] kind="var"
        declarations: VariableDeclarator[21,26]
          id: Identifier[21,22] name="a"
          init: Identifier[25,26] name="b"
      body[1]: ExpressionStatement[29,36]
        expression: AssignmentExpression[29,35] operator="+="
          left: Identifier[29,30] name="a"
          right: Identifier[34,35] name="c"
  body[1]: FunctionDeclaration[39,67]
    id: Identifier[48,50] name="f2"
    params: Identifier[51,52] name="a"
    body: BlockStatement[54,67]
      body: ExpressionStatement[57,65]
        expression: AssignmentExpression[57,64] operator="<<="
          left: Identifier[57,58] name="a"
          right: Identifier[63,64] name="b"
  body[2]: FunctionDeclaration[68,92]
    id: Identifier[77,79] name="f3"
    params: Identifier[80,81] name="a"
    body: BlockStatement[83,92]
      body: ExpressionStatement[86,90]
        expression: UpdateExpression[86,89] prefix operator="--"
          argument: Identifier[88,89] name="a"
  body[3]: FunctionDeclaration[93,140]
    id: Identifier[102,104] name="f4"
    body: BlockStatement[107,140]
      body[0]: VariableDeclaration[110,120] kind="var"
        declarations: VariableDeclarator[114,119]
          id: Identifier[114,115] name="a"
          init: Identifier[118,119] name="b"
      body[1]: ReturnStatement[122,138]
        argument: AssignmentExpression[130,136] operator="*="
          left: Identifier[130,131] name="a"
          right: Identifier[135,136] name="c"
  body[4]: FunctionDeclaration[141,173]
    id: Identifier[150,152] name="f5"
    params: Identifier[153,154] name="a"
    body: BlockStatement[156,173]
      body: ExpressionStatement[159,171]
        expression: CallExpression[159,170]
          callee: Identifier[159,160] name="x"
          arguments: AssignmentExpression[162,168] operator="/="
            left: Identifier[162,163] name="a"
            right: Identifier[167,168] name="b"
```

## prints {"mode":"beautify"}: code

```
function f1() {
  var a = b;
  a += c;
}
function f2(a) {
  a <<= b;
}
function f3(a) {
  --a;
}
function f4() {
  var a = b;
  return a *= c;
}
function f5(a) {
  x(a /= b);
}
```

## prints {"mode":"minify"}: code

```
function f1(){var a=b;a+=c}function f2(a){a<<=b}function f3(a){--a}function f4(){var a=b;return a*=c}function f5(a){x(a/=b)}
```

## prints {"mode":"minify","compress":{"defaults":false,"side_effects":true,"unused":true},"mangle":false}: code

```
function f1(){b+c}function f2(a){a<<=b}function f3(a){--a}function f4(){return b*c}function f5(a){x(a/=b)}
```

## prints {"mode":"copy"}: code

```
function f1() {
	var a = b;
	a += c;
}
function f2(a) {
	a <<= b;
}
function f3(a) {
	--a;
}
function f4() {
	var a = b;
	return (a *= c);
}
function f5(a) {
	x((a /= b));
}

```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
function f1(){b+c}function f2(n){n<<=b}function f3(n){--n}function f4(){return b*c}function f5(n){x(n/=b)}
```
