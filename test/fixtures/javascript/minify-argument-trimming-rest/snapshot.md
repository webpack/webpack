## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] ,[19,20] name[21,27] )[27,28] {[29,30] return[32,38] name[39,44] ;[44,45] }[46,47] function[48,56] name[57,61] ([61,62] name[62,67] ,[67,68] ...[69,72] name[72,76] )[76,77] {[78,79] return[81,87] name[88,92] [[92,93] num[93,94] ][94,95] ;[95,96] }[97,98] function[99,107] name[108,115] ([115,116] name[116,121] )[121,122] {[123,124] return[126,132] name[133,142] [[142,143] num[143,144] ][144,145] ;[145,146] }[147,148] name[149,156] .[156,157] name[157,160] ([160,161] name[161,165] ([165,166] string[166,169|167,168]="a" ,[169,170] string[171,174|172,173]="b" )[174,175] ,[175,176] name[177,181] ([181,182] string[182,185|183,184]="c" ,[185,186] string[187,190|188,189]="d" ,[190,191] string[192,195|193,194]="e" )[195,196] ,[196,197] name[198,205] ([205,206] string[206,209|207,208]="f" ,[209,210] string[211,214|212,213]="g" )[214,215] )[215,216] ;[216,217] end=218
```

## parses: tree

```
Program[0,218] sourceType="module"
  body[0]: FunctionDeclaration[0,47]
    id: Identifier[9,13] name="pick"
    params[0]: Identifier[14,19] name="first"
    params[1]: Identifier[21,27] name="unused"
    body: BlockStatement[29,47]
      body: ReturnStatement[32,45]
        argument: Identifier[39,44] name="first"
  body[1]: FunctionDeclaration[48,98]
    id: Identifier[57,61] name="last"
    params[0]: Identifier[62,67] name="first"
    params[1]: RestElement[69,76]
      argument: Identifier[72,76] name="rest"
    body: BlockStatement[78,98]
      body: ReturnStatement[81,96]
        argument: MemberExpression[88,95] computed
          object: Identifier[88,92] name="rest"
          property: Literal[93,94] value=1 raw="1"
  body[2]: FunctionDeclaration[99,148]
    id: Identifier[108,115] name="inspect"
    params: Identifier[116,121] name="first"
    body: BlockStatement[123,148]
      body: ReturnStatement[126,146]
        argument: MemberExpression[133,145] computed
          object: Identifier[133,142] name="arguments"
          property: Literal[143,144] value=1 raw="1"
  body[3]: ExpressionStatement[149,217]
    expression: CallExpression[149,216]
      callee: MemberExpression[149,160]
        object: Identifier[149,156] name="console"
        property: Identifier[157,160] name="log"
      arguments[0]: CallExpression[161,175]
        callee: Identifier[161,165] name="pick"
        arguments[0]: Literal[166,169] value="a" raw="\"a\""
        arguments[1]: Literal[171,174] value="b" raw="\"b\""
      arguments[1]: CallExpression[177,196]
        callee: Identifier[177,181] name="last"
        arguments[0]: Literal[182,185] value="c" raw="\"c\""
        arguments[1]: Literal[187,190] value="d" raw="\"d\""
        arguments[2]: Literal[192,195] value="e" raw="\"e\""
      arguments[2]: CallExpression[198,215]
        callee: Identifier[198,205] name="inspect"
        arguments[0]: Literal[206,209] value="f" raw="\"f\""
        arguments[1]: Literal[211,214] value="g" raw="\"g\""
```

## prints {"mode":"beautify"}: code

```
function pick(first, unused) {
  return first;
}
function last(first, ...rest) {
  return rest[1];
}
function inspect(first) {
  return arguments[1];
}
console.log(pick("a", "b"), last("c", "d", "e"), inspect("f", "g"));
```

## prints {"mode":"minify"}: code

```
function pick(first,unused){return first}function last(first,...rest){return rest[1]}function inspect(first){return arguments[1]}console.log(pick("a","b"),last("c","d","e"),inspect("f","g"));
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script"}: code

```
function pick(t,s){return t}function last(t,...s){return s[1]}function inspect(t){return arguments[1]}console.log(pick("a","b"),last("c","d","e"),inspect("f","g"));
```

## prints {"mode":"copy"}: code

```
function pick(first, unused) {
	return first;
}
function last(first, ...rest) {
	return rest[1];
}
function inspect(first) {
	return arguments[1];
}
console.log(pick("a", "b"), last("c", "d", "e"), inspect("f", "g"));

```
