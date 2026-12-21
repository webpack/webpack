## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[23,24] {[25,26] return[28,34] name[35,40] ;[40,41] }[42,43] function[44,52] name[53,58] ([58,59] name[59,64] ,[64,65] name[66,71] ,[71,72] name[73,77] )[77,78] {[79,80] return[82,88] name[89,94] ;[94,95] }[96,97] function[98,106] name[107,114] ([114,115] name[115,120] )[120,121] {[122,123] return[125,131] name[132,140] ([140,141] name[141,146] )[146,147] ;[147,148] }[149,150] function[151,159] name[160,169] ([169,170] name[170,175] ,[175,176] name[177,182] ,[182,183] name[184,188] =[189,190] string[191,198|192,197]="hello" )[198,199] {[200,201] return[203,209] name[210,215] ([215,216] name[216,221] )[221,222] ;[222,223] }[224,225] name[226,233] .[233,234] name[234,239] =[240,241] name[242,250] ;[250,251] name[252,259] .[259,260] name[260,263] ([263,264] `[264,265] template[265,265] ${[265,267] name[267,275] ([275,276] num[276,277] )[277,278] }[278,279] template[279,280] ${[280,282] name[282,287] ([287,288] string[288,291|289,290]="2" )[291,292] }[292,293] template[293,294] ${[294,296] name[296,303] ([303,304] num[304,305] )[305,306] }[306,307] template[307,308] ${[308,310] name[310,319] ([319,320] string[320,323|321,322]="3" )[323,324] }[324,325] template[325,325] `[325,326] )[326,327] ;[327,328] name[329,336] .[336,337] name[337,340] ([340,341] `[341,342] template[342,342] ${[342,344] name[344,352] ([352,353] num[353,354] ,[354,355] name[356,363] .[363,364] name[364,367] ([367,368] string[368,375|369,374]="extra" )[375,376] )[376,377] }[377,378] template[378,379] ${[379,381] name[381,388] ([388,389] string[389,392|390,391]="$" )[392,393] }[393,394] template[394,395] `[395,396] )[396,397] ;[397,398] end=399
```

## parses: tree

```
Program[0,399] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,17] name="identity"
    params: Identifier[18,23] name="value"
    body: BlockStatement[25,43]
      body: ReturnStatement[28,41]
        argument: Identifier[35,40] name="value"
  body[1]: FunctionDeclaration[44,97]
    id: Identifier[53,58] name="first"
    params[0]: Identifier[59,64] name="value"
    params[1]: Identifier[66,71] name="other"
    params[2]: Identifier[73,77] name="last"
    body: BlockStatement[79,97]
      body: ReturnStatement[82,95]
        argument: Identifier[89,94] name="value"
  body[2]: FunctionDeclaration[98,150]
    id: Identifier[107,114] name="forward"
    params: Identifier[115,120] name="value"
    body: BlockStatement[122,150]
      body: ReturnStatement[125,148]
        argument: CallExpression[132,147]
          callee: Identifier[132,140] name="identity"
          arguments: Identifier[141,146] name="value"
  body[3]: FunctionDeclaration[151,225]
    id: Identifier[160,169] name="defaulted"
    params[0]: Identifier[170,175] name="value"
    params[1]: Identifier[177,182] name="other"
    params[2]: AssignmentPattern[184,198]
      left: Identifier[184,188] name="last"
      right: Literal[191,198] value="hello" raw="\"hello\""
    body: BlockStatement[200,225]
      body: ReturnStatement[203,223]
        argument: CallExpression[210,222]
          callee: Identifier[210,215] name="first"
          arguments: Identifier[216,221] name="value"
  body[4]: ExpressionStatement[226,251]
    expression: AssignmentExpression[226,250] operator="="
      left: MemberExpression[226,239]
        object: Identifier[226,233] name="console"
        property: Identifier[234,239] name="saved"
      right: Identifier[242,250] name="identity"
  body[5]: ExpressionStatement[252,328]
    expression: CallExpression[252,327]
      callee: MemberExpression[252,263]
        object: Identifier[252,259] name="console"
        property: Identifier[260,263] name="log"
      arguments: TemplateLiteral[264,326]
        quasis[0]: TemplateElement[265,265] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[279,280] value={"raw":" ","cooked":" "}
        quasis[2]: TemplateElement[293,294] value={"raw":" ","cooked":" "}
        quasis[3]: TemplateElement[307,308] value={"raw":" ","cooked":" "}
        quasis[4]: TemplateElement[325,325] value={"raw":"","cooked":""} tail
        expressions[0]: CallExpression[267,278]
          callee: Identifier[267,275] name="identity"
          arguments: Literal[276,277] value=2 raw="2"
        expressions[1]: CallExpression[282,292]
          callee: Identifier[282,287] name="first"
          arguments: Literal[288,291] value="2" raw="\"2\""
        expressions[2]: CallExpression[296,306]
          callee: Identifier[296,303] name="forward"
          arguments: Literal[304,305] value=3 raw="3"
        expressions[3]: CallExpression[310,324]
          callee: Identifier[310,319] name="defaulted"
          arguments: Literal[320,323] value="3" raw="\"3\""
  body[6]: ExpressionStatement[329,398]
    expression: CallExpression[329,397]
      callee: MemberExpression[329,340]
        object: Identifier[329,336] name="console"
        property: Identifier[337,340] name="log"
      arguments: TemplateLiteral[341,396]
        quasis[0]: TemplateElement[342,342] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[378,379] value={"raw":" ","cooked":" "}
        quasis[2]: TemplateElement[394,395] value={"raw":"{","cooked":"{"} tail
        expressions[0]: CallExpression[344,377]
          callee: Identifier[344,352] name="identity"
          arguments[0]: Literal[353,354] value=4 raw="4"
          arguments[1]: CallExpression[356,376]
            callee: MemberExpression[356,367]
              object: Identifier[356,363] name="console"
              property: Identifier[364,367] name="log"
            arguments: Literal[368,375] value="extra" raw="\"extra\""
        expressions[1]: CallExpression[381,393]
          callee: Identifier[381,388] name="forward"
          arguments: Literal[389,392] value="$" raw="\"$\""
```

## prints {"mode":"beautify"}: code

```
function identity(value) {
  return value;
}
function first(value, other, last) {
  return value;
}
function forward(value) {
  return identity(value);
}
function defaulted(value, other, last = "hello") {
  return first(value);
}
console.saved = identity;
console.log(`${identity(2)} ${first("2")} ${forward(3)} ${defaulted("3")}`);
console.log(`${identity(4, console.log("extra"))} ${forward("$")}{`);
```

## prints {"mode":"minify"}: code

```
function identity(value){return value}function first(value,other,last){return value}function forward(value){return identity(value)}function defaulted(value,other,last="hello"){return first(value)}console.saved=identity;console.log(`${identity(2)} ${first("2")} ${forward(3)} ${defaulted("3")}`);console.log(`${identity(4,console.log("extra"))} ${forward("$")}{`);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function identity(value){return value}function forward(value){return value}console.saved=identity,console.log(`2 2 ${forward(3)} 3`),console.log(`${identity(4,console.log("extra"))} ${forward("$")}{`);
```

## prints {"mode":"copy"}: code

```
function identity(value) {
	return value;
}
function first(value, other, last) {
	return value;
}
function forward(value) {
	return identity(value);
}
function defaulted(value, other, last = "hello") {
	return first(value);
}
console.saved = identity;
console.log(`${identity(2)} ${first("2")} ${forward(3)} ${defaulted("3")}`);
console.log(`${identity(4, console.log("extra"))} ${forward("$")}{`);

```

## prints {"mode":"minify","compress":{"toplevel":true},"module":true,"mangle":false}: code

```
function identity(value){return value}function forward(value){return value}console.saved=identity,console.log(`2 2 ${forward(3)} 3`),console.log(`${identity(4,console.log("extra"))} ${forward("$")}{`);
```
