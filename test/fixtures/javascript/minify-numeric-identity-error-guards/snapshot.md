## tokenizes: tokens

```
function[0,8] name[9,18] ([18,19] name[19,24] )[24,25] {[26,27] return[29,35] +/-[36,37] name[37,42] *[43,44] num[45,46] ;[46,47] }[48,49] function[50,58] name[59,65] ([65,66] name[66,71] )[71,72] {[73,74] return[76,82] ([83,84] num[84,85] *[86,87] name[88,93] )[93,94] /[95,96] num[97,98] ;[98,99] }[100,101] function[102,110] name[111,122] ([122,123] )[123,124] {[125,126] return[128,134] num[135,136] ;[136,137] }[138,139] function[140,148] name[149,159] ([159,160] name[160,165] )[165,166] {[167,168] return[170,176] name[177,182] *[183,184] name[185,196] ([196,197] )[197,198] *[199,200] name[201,212] ([212,213] )[213,214] ;[214,215] }[216,217] end=218
```

## parses: tree

```
Program[0,218] sourceType="module"
  body[0]: FunctionDeclaration[0,49]
    id: Identifier[9,18] name="converted"
    params: Identifier[19,24] name="value"
    body: BlockStatement[26,49]
      body: ReturnStatement[29,47]
        argument: BinaryExpression[36,46] operator="*"
          left: UnaryExpression[36,42] prefix operator="+"
            argument: Identifier[37,42] name="value"
          right: Literal[45,46] value=1 raw="1"
  body[1]: FunctionDeclaration[50,101]
    id: Identifier[59,65] name="nested"
    params: Identifier[66,71] name="value"
    body: BlockStatement[73,101]
      body: ReturnStatement[76,99]
        argument: BinaryExpression[83,98] operator="/"
          left: BinaryExpression[84,93] operator="*"
            left: Literal[84,85] value=1 raw="1"
            right: Identifier[88,93] name="value"
          right: Literal[97,98] value=1 raw="1"
  body[2]: FunctionDeclaration[102,139]
    id: Identifier[111,122] name="identityOne"
    body: BlockStatement[125,139]
      body: ReturnStatement[128,137]
        argument: Literal[135,136] value=1 raw="1"
  body[3]: FunctionDeclaration[140,217]
    id: Identifier[149,159] name="nestedCall"
    params: Identifier[160,165] name="value"
    body: BlockStatement[167,217]
      body: ReturnStatement[170,215]
        argument: BinaryExpression[177,214] operator="*"
          left: BinaryExpression[177,198] operator="*"
            left: Identifier[177,182] name="value"
            right: CallExpression[185,198]
              callee: Identifier[185,196] name="identityOne"
          right: CallExpression[201,214]
            callee: Identifier[201,212] name="identityOne"
```

## prints {"mode":"beautify"}: code

```
function converted(value) {
  return +value * 1;
}
function nested(value) {
  return 1 * value / 1;
}
function identityOne() {
  return 1;
}
function nestedCall(value) {
  return value * identityOne() * identityOne();
}
```

## prints {"mode":"minify"}: code

```
function converted(value){return+value*1}function nested(value){return 1*value/1}function identityOne(){return 1}function nestedCall(value){return value*identityOne()*identityOne()}
```

## prints {"mode":"minify","compress":{"toplevel":true,"topRetain":["converted","nested","nestedCall"],"pure_conversions":false},"mangle":false}: code

```
function converted(value){return+value}function nested(value){return 1*value}function identityOne(){return 1}function nestedCall(value){return value*identityOne()*identityOne()}
```

## prints {"mode":"copy"}: code

```
function converted(value) {
	return +value * 1;
}
function nested(value) {
	return (1 * value) / 1;
}
function identityOne() {
	return 1;
}
function nestedCall(value) {
	return value * identityOne() * identityOne();
}

```
