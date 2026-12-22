## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,25] =[25,26] string[26,37|27,36]="undefined" ,[37,38] name[38,42] =[42,43] [[43,44] ][44,45] ,[45,46] name[46,51] =[51,52] {[52,53] name[53,60] ([60,61] )[61,62] {[62,63] name[63,67] .[67,68] name[68,72] ([72,73] string[73,86|74,85]="bad valueOf" )[86,87] ;[87,88] return[88,94] num[95,96] }[96,97] }[97,98] ,[98,99] name[99,105] =[105,106] {[106,107] name[107,110] name[111,115] ([115,116] )[116,117] {[117,118] name[118,122] .[122,123] name[123,127] ([127,128] string[128,133|129,132]="get" )[133,134] ;[134,135] return[135,141] name[142,147] }[147,148] }[148,149] ;[149,150] name[150,157] .[157,158] name[158,161] ([161,162] typeof[162,168] name[169,175] .[175,176] name[176,180] ==/!=/===/!==[180,183] name[183,192] ,[192,193] typeof[193,199] name[200,206] .[206,207] name[207,211] ==/!=/===/!==[211,214] name[214,223] ,[223,224] name[224,228] .[228,229] name[229,233] ([233,234] string[234,237|235,236]="," )[237,238] )[238,239] ;[239,240] if[240,242] ([242,243] typeof[243,249] name[250,258] ==/!=/===/!==[258,261] string[261,272|262,271]="undefined" &&[272,274] string[274,279|275,278]="all" in[279,281] name[282,290] )[290,291] name[291,298] .[298,299] name[299,302] ([302,303] typeof[303,309] name[310,318] .[318,319] name[319,322] ==/!=/===/!==[322,325] name[325,334] ,[334,335] typeof[335,341] name[342,350] .[350,351] name[351,354] ==/!=/===/!==[354,357] name[357,366] )[366,367] }[367,368] )[368,369] ([369,370] )[370,371] ;[371,372] end=373
```

## parses: tree

```
Program[0,373] sourceType="module"
  body: ExpressionStatement[0,372]
    expression: CallExpression[0,371]
      callee: FunctionExpression[1,368]
        body: BlockStatement[11,368]
          body[0]: VariableDeclaration[12,150] kind="var"
            declarations[0]: VariableDeclarator[16,37]
              id: Identifier[16,25] name="UNDEFINED"
              init: Literal[26,37] value="undefined" raw="\"undefined\""
            declarations[1]: VariableDeclarator[38,45]
              id: Identifier[38,42] name="seen"
              init: ArrayExpression[43,45]
            declarations[2]: VariableDeclarator[46,98]
              id: Identifier[46,51] name="value"
              init: ObjectExpression[52,98]
                properties: Property[53,97] method kind="init"
                  key: Identifier[53,60] name="valueOf"
                  value: FunctionExpression[60,97]
                    body: BlockStatement[62,97]
                      body[0]: ExpressionStatement[63,88]
                        expression: CallExpression[63,87]
                          callee: MemberExpression[63,72]
                            object: Identifier[63,67] name="seen"
                            property: Identifier[68,72] name="push"
                          arguments: Literal[73,86] value="bad valueOf" raw="\"bad valueOf\""
                      body[1]: ReturnStatement[88,96]
                        argument: Literal[95,96] value=0 raw="0"
            declarations[3]: VariableDeclarator[99,149]
              id: Identifier[99,105] name="holder"
              init: ObjectExpression[106,149]
                properties: Property[107,148] kind="get"
                  key: Identifier[111,115] name="item"
                  value: FunctionExpression[115,148]
                    body: BlockStatement[117,148]
                      body[0]: ExpressionStatement[118,135]
                        expression: CallExpression[118,134]
                          callee: MemberExpression[118,127]
                            object: Identifier[118,122] name="seen"
                            property: Identifier[123,127] name="push"
                          arguments: Literal[128,133] value="get" raw="\"get\""
                      body[1]: ReturnStatement[135,147]
                        argument: Identifier[142,147] name="value"
          body[1]: ExpressionStatement[150,240]
            expression: CallExpression[150,239]
              callee: MemberExpression[150,161]
                object: Identifier[150,157] name="console"
                property: Identifier[158,161] name="log"
              arguments[0]: BinaryExpression[162,192] operator="==="
                left: UnaryExpression[162,180] prefix operator="typeof"
                  argument: MemberExpression[169,180]
                    object: Identifier[169,175] name="holder"
                    property: Identifier[176,180] name="item"
                right: Identifier[183,192] name="UNDEFINED"
              arguments[1]: BinaryExpression[193,223] operator="!=="
                left: UnaryExpression[193,211] prefix operator="typeof"
                  argument: MemberExpression[200,211]
                    object: Identifier[200,206] name="holder"
                    property: Identifier[207,211] name="item"
                right: Identifier[214,223] name="UNDEFINED"
              arguments[2]: CallExpression[224,238]
                callee: MemberExpression[224,233]
                  object: Identifier[224,228] name="seen"
                  property: Identifier[229,233] name="join"
                arguments: Literal[234,237] value="," raw="\",\""
          body[2]: IfStatement[240,367]
            test: LogicalExpression[243,290] operator="&&"
              left: BinaryExpression[243,272] operator="!=="
                left: UnaryExpression[243,258] prefix operator="typeof"
                  argument: Identifier[250,258] name="document"
                right: Literal[261,272] value="undefined" raw="\"undefined\""
              right: BinaryExpression[274,290] operator="in"
                left: Literal[274,279] value="all" raw="\"all\""
                right: Identifier[282,290] name="document"
            consequent: ExpressionStatement[291,367]
              expression: CallExpression[291,367]
                callee: MemberExpression[291,302]
                  object: Identifier[291,298] name="console"
                  property: Identifier[299,302] name="log"
                arguments[0]: BinaryExpression[303,334] operator="==="
                  left: UnaryExpression[303,322] prefix operator="typeof"
                    argument: MemberExpression[310,322]
                      object: Identifier[310,318] name="document"
                      property: Identifier[319,322] name="all"
                  right: Identifier[325,334] name="UNDEFINED"
                arguments[1]: BinaryExpression[335,366] operator="!=="
                  left: UnaryExpression[335,354] prefix operator="typeof"
                    argument: MemberExpression[342,354]
                      object: Identifier[342,350] name="document"
                      property: Identifier[351,354] name="all"
                  right: Identifier[357,366] name="UNDEFINED"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var UNDEFINED = "undefined",
    seen = [],
    value = {
      valueOf() {
        seen.push("bad valueOf");
        return 0;
      },
    },
    holder = {
      get item() {
        seen.push("get");
        return value;
      },
    };
    console.log(
      typeof holder.item === UNDEFINED,
      typeof holder.item !== UNDEFINED,
      seen.join(",")
    );
    if (typeof document !== "undefined" && "all" in document) console.log(
      typeof document.all === UNDEFINED,
      typeof document.all !== UNDEFINED
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var UNDEFINED="undefined",seen=[],value={valueOf(){seen.push("bad valueOf");return 0}},holder={get item(){seen.push("get");return value}};console.log(typeof holder.item===UNDEFINED,typeof holder.item!==UNDEFINED,seen.join(","));if(typeof document!=="undefined"&&"all"in document)console.log(typeof document.all===UNDEFINED,typeof document.all!==UNDEFINED)})();
```

## prints {"compress":{"defaults":true,"passes":2,"pure_getters":false},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
!function(){var seen=[],value={valueOf:()=>(seen.push(`bad valueOf`),0)},holder={get item(){return seen.push(`get`),value}};console.log(typeof holder.item>`u`,typeof holder.item<`u`,seen.join(`,`)),typeof document<`u`&&`all`in document&&console.log(typeof document.all>`u`,typeof document.all<`u`)}();
```

## prints {"mode":"copy"}: code

```
(function(){var UNDEFINED="undefined",seen=[],value={valueOf(){seen.push("bad valueOf");return 0}},holder={get item(){seen.push("get");return value}};console.log(typeof holder.item===UNDEFINED,typeof holder.item!==UNDEFINED,seen.join(","));if(typeof document!=="undefined"&&"all"in document)console.log(typeof document.all===UNDEFINED,typeof document.all!==UNDEFINED)})();

```

## prints {"mode":"minify","compress":{"pure_getters":false},"mangle":false,"module":false}: code

```
!function(){var seen=[],value={valueOf:()=>(seen.push("bad valueOf"),0)},holder={get item(){return seen.push("get"),value}};console.log(typeof holder.item>"u",typeof holder.item<"u",seen.join(",")),typeof document<"u"&&"all"in document&&console.log(typeof document.all>"u",typeof document.all<"u")}();
```
