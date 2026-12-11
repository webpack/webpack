## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] *[22,23] name[24,30] ([30,31] )[31,32] {[33,34] if[36,38] ([39,40] name[40,45] num[46,47] )[47,48] return[49,55] ;[55,56] name[58,61] .[61,62] name[62,66] ([66,67] string[67,72|68,71]="ran" )[72,73] ;[73,74] }[75,76] var[77,80] name[81,90] =[91,92] name[93,99] ([99,100] )[100,101] ;[101,102] name[103,106] .[106,107] name[107,111] ([111,112] name[112,121] .[121,122] name[122,126] ([126,127] )[127,128] .[128,129] name[129,134] )[134,135] ;[135,136] name[137,146] .[146,147] name[147,151] ([151,152] num[152,153] )[153,154] ;[154,155] if[156,158] ([159,160] name[160,163] .[163,164] name[164,170] </>/<=/>=[171,172] num[173,174] )[174,175] throw[176,181] new[182,185] name[186,191] ([191,192] string[192,203|193,202]="unreached" )[203,204] ;[204,205] name[206,213] .[213,214] name[214,217] ([217,218] name[218,221] .[221,222] name[222,226] ([226,227] )[227,228] )[228,229] ;[229,230] end=231
```

## parses: tree

```
Program[0,231] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,76] generator
    id: Identifier[24,30] name="tested"
    body: BlockStatement[33,76]
      body[0]: IfStatement[36,56]
        test: YieldExpression[40,47]
          argument: Literal[46,47] value=1 raw="1"
        consequent: ReturnStatement[49,56]
      body[1]: ExpressionStatement[58,74]
        expression: CallExpression[58,73]
          callee: MemberExpression[58,66]
            object: Identifier[58,61] name="log"
            property: Identifier[62,66] name="push"
          arguments: Literal[67,72] value="ran" raw="\"ran\""
  body[2]: VariableDeclaration[77,102] kind="var"
    declarations: VariableDeclarator[81,101]
      id: Identifier[81,90] name="generator"
      init: CallExpression[93,101]
        callee: Identifier[93,99] name="tested"
  body[3]: ExpressionStatement[103,136]
    expression: CallExpression[103,135]
      callee: MemberExpression[103,111]
        object: Identifier[103,106] name="log"
        property: Identifier[107,111] name="push"
      arguments: MemberExpression[112,134]
        object: CallExpression[112,128]
          callee: MemberExpression[112,126]
            object: Identifier[112,121] name="generator"
            property: Identifier[122,126] name="next"
        property: Identifier[129,134] name="value"
  body[4]: ExpressionStatement[137,155]
    expression: CallExpression[137,154]
      callee: MemberExpression[137,151]
        object: Identifier[137,146] name="generator"
        property: Identifier[147,151] name="next"
      arguments: Literal[152,153] value=0 raw="0"
  body[5]: IfStatement[156,205]
    test: BinaryExpression[160,174] operator=">"
      left: MemberExpression[160,170]
        object: Identifier[160,163] name="log"
        property: Identifier[164,170] name="length"
      right: Literal[173,174] value=9 raw="9"
    consequent: ThrowStatement[176,205]
      argument: NewExpression[182,204]
        callee: Identifier[186,191] name="Error"
        arguments: Literal[192,203] value="unreached" raw="\"unreached\""
  body[6]: ExpressionStatement[206,230]
    expression: CallExpression[206,229]
      callee: MemberExpression[206,217]
        object: Identifier[206,213] name="console"
        property: Identifier[214,217] name="log"
      arguments: CallExpression[218,228]
        callee: MemberExpression[218,226]
          object: Identifier[218,221] name="log"
          property: Identifier[222,226] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function* tested() {
  if (yield 1) return;
  log.push("ran");
}
var generator = tested();
log.push(generator.next().value);
generator.next(0);
if (log.length > 9) throw new Error("unreached");
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function*tested(){if(yield 1)return;log.push("ran")}var generator=tested();log.push(generator.next().value);generator.next(0);if(log.length>9)throw new Error("unreached");console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function*tested(){if(!(yield 1))log.push("ran")}var generator=tested();log.push(generator.next().value),generator.next(0);if(log.length>9)throw Error("unreached");console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function*tested(){if(!(yield 1))log.push(`ran`)}var generator=tested();log.push(generator.next().value),generator.next(0);if(log.length>9)throw Error(`unreached`);console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function* tested() {
	if (yield 1) return;
	log.push("ran");
}
var generator = tested();
log.push(generator.next().value);
generator.next(0);
if (log.length > 9) throw new Error("unreached");
console.log(log.join());

```
