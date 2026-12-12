## tokenizes: tokens

```
comment[0,66|2,66|0,2]// name[67,73] ([73,74] {[74,75] name[76,84] ([84,85] )[85,86] {[87,88] return[89,95] string[96,99|97,98]="x" ;[99,100] }[101,102] }[103,104] )[104,105] ;[105,106] new[107,110] name[111,117] ([117,118] {[118,119] name[120,127] ([127,128] )[128,129] {[130,131] return[132,138] num[139,140] ;[140,141] }[142,143] }[144,145] )[145,146] ;[146,147] name[148,154] .[154,155] for[155,158] ([158,159] {[159,160] name[161,169] :[169,170] ([171,172] )[172,173] =>[174,176] string[177,182|178,181]="key" }[183,184] )[184,185] ;[185,186] comment[187,243|189,243|187,189]// name[244,250] ([250,251] {[251,252] name[253,261] ([261,262] )[262,263] {[264,265] name[266,273] .[273,274] name[274,277] ([277,278] string[278,289|279,288]="converted" )[289,290] ;[290,291] return[292,298] string[299,302|300,301]="y" ;[302,303] }[304,305] }[306,307] )[307,308] ;[308,309] try[310,313] {[314,315] name[317,323] ([323,324] {[324,325] name[326,333] ([333,334] )[334,335] {[336,337] return[338,344] num[345,347]=1n ;[347,348] }[349,350] }[351,352] )[352,353] +/-[354,355] num[356,357] ;[357,358] }[359,360] catch[361,366] ([367,368] name[368,373] )[373,374] {[375,376] name[378,385] .[385,386] name[386,389] ([389,390] name[390,395] .[395,396] name[396,407] .[407,408] name[408,412] )[412,413] ;[413,414] }[415,416] name[417,424] .[424,425] name[425,428] ([428,429] string[429,431|430,430]="" +/-[432,433] {[434,435] name[436,444] ([444,445] )[445,446] {[447,448] return[449,455] string[456,462|457,461]="text" ;[462,463] }[464,465] }[466,467] )[467,468] ;[468,469] name[470,477] .[477,478] name[478,481] ([481,482] name[482,488] .[488,489] for[489,492] ([492,493] string[493,501|494,500]="shared" )[501,502] ==/!=/===/!==[503,506] name[507,513] .[513,514] for[514,517] ([517,518] string[518,526|519,525]="shared" )[526,527] )[527,528] ;[528,529] end=530
```

## parses: tree

```
Program[0,530] sourceType="module"
  body[0]: ExpressionStatement[67,106]
    expression: CallExpression[67,105]
      callee: Identifier[67,73] name="String"
      arguments: ObjectExpression[74,104]
        properties: Property[76,102] method kind="init"
          key: Identifier[76,84] name="toString"
          value: FunctionExpression[84,102]
            body: BlockStatement[87,102]
              body: ReturnStatement[89,100]
                argument: Literal[96,99] value="x" raw="\"x\""
  body[1]: ExpressionStatement[107,147]
    expression: NewExpression[107,146]
      callee: Identifier[111,117] name="Number"
      arguments: ObjectExpression[118,145]
        properties: Property[120,143] method kind="init"
          key: Identifier[120,127] name="valueOf"
          value: FunctionExpression[127,143]
            body: BlockStatement[130,143]
              body: ReturnStatement[132,141]
                argument: Literal[139,140] value=1 raw="1"
  body[2]: ExpressionStatement[148,186]
    expression: CallExpression[148,185]
      callee: MemberExpression[148,158]
        object: Identifier[148,154] name="Symbol"
        property: Identifier[155,158] name="for"
      arguments: ObjectExpression[159,184]
        properties: Property[161,182] kind="init"
          key: Identifier[161,169] name="toString"
          value: ArrowFunctionExpression[171,182] expression
            body: Literal[177,182] value="key" raw="\"key\""
  body[3]: ExpressionStatement[244,309]
    expression: CallExpression[244,308]
      callee: Identifier[244,250] name="String"
      arguments: ObjectExpression[251,307]
        properties: Property[253,305] method kind="init"
          key: Identifier[253,261] name="toString"
          value: FunctionExpression[261,305]
            body: BlockStatement[264,305]
              body[0]: ExpressionStatement[266,291]
                expression: CallExpression[266,290]
                  callee: MemberExpression[266,277]
                    object: Identifier[266,273] name="console"
                    property: Identifier[274,277] name="log"
                  arguments: Literal[278,289] value="converted" raw="\"converted\""
              body[1]: ReturnStatement[292,303]
                argument: Literal[299,302] value="y" raw="\"y\""
  body[4]: TryStatement[310,416]
    block: BlockStatement[314,360]
      body: ExpressionStatement[317,358]
        expression: BinaryExpression[317,357] operator="+"
          left: CallExpression[317,353]
            callee: Identifier[317,323] name="Number"
            arguments: ObjectExpression[324,352]
              properties: Property[326,350] method kind="init"
                key: Identifier[326,333] name="valueOf"
                value: FunctionExpression[333,350]
                  body: BlockStatement[336,350]
                    body: ReturnStatement[338,348]
                      argument: Literal[345,347] value=1n raw="1n"
          right: Literal[356,357] value=1 raw="1"
    handler: CatchClause[361,416]
      param: Identifier[368,373] name="error"
      body: BlockStatement[375,416]
        body: ExpressionStatement[378,414]
          expression: CallExpression[378,413]
            callee: MemberExpression[378,389]
              object: Identifier[378,385] name="console"
              property: Identifier[386,389] name="log"
            arguments: MemberExpression[390,412]
              object: MemberExpression[390,407]
                object: Identifier[390,395] name="error"
                property: Identifier[396,407] name="constructor"
              property: Identifier[408,412] name="name"
  body[5]: ExpressionStatement[417,469]
    expression: CallExpression[417,468]
      callee: MemberExpression[417,428]
        object: Identifier[417,424] name="console"
        property: Identifier[425,428] name="log"
      arguments: BinaryExpression[429,467] operator="+"
        left: Literal[429,431] raw="\"\""
        right: ObjectExpression[434,467]
          properties: Property[436,465] method kind="init"
            key: Identifier[436,444] name="toString"
            value: FunctionExpression[444,465]
              body: BlockStatement[447,465]
                body: ReturnStatement[449,463]
                  argument: Literal[456,462] value="text" raw="\"text\""
  body[6]: ExpressionStatement[470,529]
    expression: CallExpression[470,528]
      callee: MemberExpression[470,481]
        object: Identifier[470,477] name="console"
        property: Identifier[478,481] name="log"
      arguments: BinaryExpression[482,527] operator="==="
        left: CallExpression[482,502]
          callee: MemberExpression[482,492]
            object: Identifier[482,488] name="Symbol"
            property: Identifier[489,492] name="for"
          arguments: Literal[493,501] value="shared" raw="\"shared\""
        right: CallExpression[507,527]
          callee: MemberExpression[507,517]
            object: Identifier[507,513] name="Symbol"
            property: Identifier[514,517] name="for"
          arguments: Literal[518,526] value="shared" raw="\"shared\""
```

## prints {"mode":"beautify"}: code

```
String(
  {
    toString() {
      return "x";
    }
  }
);
new Number(
  {
    valueOf() {
      return 1;
    }
  }
);
Symbol.for({ toString: () => "key" });
String(
  {
    toString() {
      console.log("converted");
      return "y";
    }
  }
);
try {
  Number(
      {
        valueOf() {
          return 1n;
        }
      }
    ) +
    1;
} catch (error) {
  console.log(error.constructor.name);
}
console.log(
  "" +
    {
      toString() {
        return "text";
      }
    }
);
console.log(Symbol.for("shared") === Symbol.for("shared"));
```

## prints {"mode":"minify"}: code

```
String({toString(){return"x"}});new Number({valueOf(){return 1}});Symbol.for({toString:()=>"key"});String({toString(){console.log("converted");return"y"}});try{Number({valueOf(){return 1n}})+1}catch(error){console.log(error.constructor.name)}console.log(""+{toString(){return"text"}});console.log(Symbol.for("shared")===Symbol.for("shared"));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
Symbol.for({toString:()=>"key"}),String({toString:()=>(console.log("converted"),"y")});try{Number({valueOf:()=>1n})+1}catch(r){console.log(r.constructor.name)}console.log(""+{toString:()=>"text"}),console.log(Symbol.for("shared")===Symbol.for("shared"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Symbol.for({toString:()=>"key"}),String({toString:()=>(console.log("converted"),"y")});try{Number({valueOf:()=>1n})+1}catch(error){console.log(error.constructor.name)}console.log(""+{toString:()=>"text"}),console.log(Symbol.for("shared")===Symbol.for("shared"));
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
Symbol.for({toString:()=>"key"}),String({toString:()=>(console.log("converted"),"y")});try{Number({valueOf:()=>1n})+1}catch(error){console.log(error.constructor.name)}console.log(""+{toString:()=>"text"}),console.log(Symbol.for("shared")===Symbol.for("shared"));
```

## prints {"mode":"copy"}: code

```
// Dropped: a conversion that only returns a literal runs nothing.
String({ toString() { return "x"; } });
new Number({ valueOf() { return 1; } });
Symbol.for({ toString: () => "key" });
// Kept: the conversion logs, throws or is read as text.
String({ toString() { console.log("converted"); return "y"; } });
try {
	Number({ valueOf() { return 1n; } }) + 1;
} catch (error) {
	console.log(error.constructor.name);
}
console.log("" + { toString() { return "text"; } });
console.log(Symbol.for("shared") === Symbol.for("shared"));

```
