## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,18] ,[18,19] name[20,25] )[25,26] {[27,28] return[30,36] name[37,41] |[42,43] name[44,49] ;[49,50] }[51,52] function[53,61] name[62,67] ([67,68] name[68,72] ,[72,73] name[74,79] )[79,80] {[81,82] return[84,90] name[91,95] +/-[96,97] name[98,103] ;[103,104] }[105,106] name[107,114] .[114,115] name[115,118] ([118,119] name[119,123] ([123,124] num[124,126]=1n ,[126,127] num[128,130]=2n )[130,131] ==/!=/===/!==[132,135] num[136,137] )[137,138] ;[138,139] try[140,143] {[144,145] name[147,154] .[154,155] name[155,158] ([158,159] name[159,164] ([164,165] num[165,167]=1n ,[167,168] num[169,170] )[170,171] )[171,172] ;[172,173] }[174,175] catch[176,181] {[182,183] name[185,192] .[192,193] name[193,196] ([196,197] string[197,216|198,215]="mixed types threw" )[216,217] ;[217,218] }[219,220] end=221
```

## parses: tree

```
Program[0,221] sourceType="module"
  body[0]: FunctionDeclaration[0,52]
    id: Identifier[9,13] name="mask"
    params[0]: Identifier[14,18] name="left"
    params[1]: Identifier[20,25] name="right"
    body: BlockStatement[27,52]
      body: ReturnStatement[30,50]
        argument: BinaryExpression[37,49] operator="|"
          left: Identifier[37,41] name="left"
          right: Identifier[44,49] name="right"
  body[1]: FunctionDeclaration[53,106]
    id: Identifier[62,67] name="mixed"
    params[0]: Identifier[68,72] name="left"
    params[1]: Identifier[74,79] name="right"
    body: BlockStatement[81,106]
      body: ReturnStatement[84,104]
        argument: BinaryExpression[91,103] operator="+"
          left: Identifier[91,95] name="left"
          right: Identifier[98,103] name="right"
  body[2]: ExpressionStatement[107,139]
    expression: CallExpression[107,138]
      callee: MemberExpression[107,118]
        object: Identifier[107,114] name="console"
        property: Identifier[115,118] name="log"
      arguments: BinaryExpression[119,137] operator="==="
        left: CallExpression[119,131]
          callee: Identifier[119,123] name="mask"
          arguments[0]: Literal[124,126] value=1n raw="1n"
          arguments[1]: Literal[128,130] value=2n raw="2n"
        right: Literal[136,137] value=3 raw="3"
  body[3]: TryStatement[140,220]
    block: BlockStatement[144,175]
      body: ExpressionStatement[147,173]
        expression: CallExpression[147,172]
          callee: MemberExpression[147,158]
            object: Identifier[147,154] name="console"
            property: Identifier[155,158] name="log"
          arguments: CallExpression[159,171]
            callee: Identifier[159,164] name="mixed"
            arguments[0]: Literal[165,167] value=1n raw="1n"
            arguments[1]: Literal[169,170] value=2 raw="2"
    handler: CatchClause[176,220]
      body: BlockStatement[182,220]
        body: ExpressionStatement[185,218]
          expression: CallExpression[185,217]
            callee: MemberExpression[185,196]
              object: Identifier[185,192] name="console"
              property: Identifier[193,196] name="log"
            arguments: Literal[197,216] value="mixed types threw" raw="\"mixed types threw\""
```

## prints {"mode":"beautify"}: code

```
function mask(left, right) {
  return left | right;
}
function mixed(left, right) {
  return left + right;
}
console.log(mask(1n, 2n) === 3);
try {
  console.log(mixed(1n, 2));
} catch {
  console.log("mixed types threw");
}
```

## prints {"mode":"minify"}: code

```
function mask(left,right){return left|right}function mixed(left,right){return left+right}console.log(mask(1n,2n)===3);try{console.log(mixed(1n,2))}catch{console.log("mixed types threw")}
```

## prints {"mode":"minify","compress":{"toplevel":true},"ecma":2020}: code

```
console.log(!1);try{console.log(1n+2)}catch{console.log(`mixed types threw`)}
```

## prints {"mode":"copy"}: code

```
function mask(left, right) {
	return left | right;
}
function mixed(left, right) {
	return left + right;
}
console.log(mask(1n, 2n) === 3);
try {
	console.log(mixed(1n, 2));
} catch {
	console.log("mixed types threw");
}

```
