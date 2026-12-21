## tokenizes: tokens

```
var[0,3] name[4,10] =[10,11] [[11,12] ][12,13] ,[13,14] name[14,19] =[19,20] {[20,21] name[21,28] ([28,29] )[29,30] {[30,31] name[31,37] .[37,38] name[38,42] ([42,43] string[43,52|44,51]="convert" )[52,53] ;[53,54] return[54,60] num[61,62] }[62,63] }[63,64] ;[64,65] if[65,67] ([67,68] ([68,69] ++/--[69,71] name[71,76] ,[76,77] false[77,82] )[82,83] )[83,84] {[84,85] if[85,87] ([87,88] name[88,95] ([95,96] )[96,97] )[97,98] var[98,101] name[102,108] =[108,109] name[109,112] ([112,113] )[113,114] }[114,115] name[115,122] .[122,123] name[123,126] ([126,127] name[127,132] ,[132,133] typeof[133,139] name[140,146] ,[146,147] name[147,153] .[153,154] name[154,158] ([158,159] string[159,162|160,161]="|" )[162,163] )[163,164] ;[164,165] end=166
```

## parses: tree

```
Program[0,166] sourceType="module"
  body[0]: VariableDeclaration[0,65] kind="var"
    declarations[0]: VariableDeclarator[4,13]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[11,13]
    declarations[1]: VariableDeclarator[14,64]
      id: Identifier[14,19] name="value"
      init: ObjectExpression[20,64]
        properties: Property[21,63] method kind="init"
          key: Identifier[21,28] name="valueOf"
          value: FunctionExpression[28,63]
            body: BlockStatement[30,63]
              body[0]: ExpressionStatement[31,54]
                expression: CallExpression[31,53]
                  callee: MemberExpression[31,42]
                    object: Identifier[31,37] name="events"
                    property: Identifier[38,42] name="push"
                  arguments: Literal[43,52] value="convert" raw="\"convert\""
              body[1]: ReturnStatement[54,62]
                argument: Literal[61,62] value=3 raw="3"
  body[1]: IfStatement[65,115]
    test: SequenceExpression[69,82]
      expressions[0]: UpdateExpression[69,76] prefix operator="--"
        argument: Identifier[71,76] name="value"
      expressions[1]: Literal[77,82] value=false raw="false"
    consequent: BlockStatement[84,115]
      body: IfStatement[85,114]
        test: CallExpression[88,97]
          callee: Identifier[88,95] name="unknown"
        consequent: VariableDeclaration[98,114] kind="var"
          declarations: VariableDeclarator[102,114]
            id: Identifier[102,108] name="ignore"
            init: CallExpression[109,114]
              callee: Identifier[109,112] name="bad"
  body[2]: ExpressionStatement[115,165]
    expression: CallExpression[115,164]
      callee: MemberExpression[115,126]
        object: Identifier[115,122] name="console"
        property: Identifier[123,126] name="log"
      arguments[0]: Identifier[127,132] name="value"
      arguments[1]: UnaryExpression[133,146] prefix operator="typeof"
        argument: Identifier[140,146] name="ignore"
      arguments[2]: CallExpression[147,163]
        callee: MemberExpression[147,158]
          object: Identifier[147,153] name="events"
          property: Identifier[154,158] name="join"
        arguments: Literal[159,162] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var events = [],
value = {
  valueOf() {
    events.push("convert");
    return 3;
  },
};
if (--value, false) {
  if (unknown()) var ignore = bad();
}
console.log(value, typeof ignore, events.join("|"));
```

## prints {"mode":"minify"}: code

```
var events=[],value={valueOf(){events.push("convert");return 3}};if(--value,false){if(unknown())var ignore=bad()}console.log(value,typeof ignore,events.join("|"));
```

## prints {"mode":"minify","compress":{"defaults":false,"booleans":true,"conditionals":true,"side_effects":true,"dead_code":true},"mangle":false,"module":false,"ecma":2020,"sourceType":"script"}: code

```
var events=[],value={valueOf:()=>(events.push(`convert`),3)};if(--value,0)var ignore;console.log(value,typeof ignore,events.join(`|`));
```

## prints {"mode":"copy"}: code

```
var events=[],value={valueOf(){events.push("convert");return 3}};if((--value,false)){if(unknown())var ignore=bad()}console.log(value,typeof ignore,events.join("|"));

```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
var events=[],value={valueOf:()=>(events.push("convert"),3)};if(--value,0)var ignore;console.log(value,typeof ignore,events.join("|"));
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":false}: code

```
var events=[],value={valueOf:()=>(events.push("convert"),3)};if(--value,0)var ignore;console.log(value,"undefined",events.join("|"));
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":true}: code

```
var e=[],n={valueOf:()=>(e.push("convert"),3)};if(--n,0)var v;console.log(n,"undefined",e.join("|"));
```
