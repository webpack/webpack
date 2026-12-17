## tokenizes: tokens

```
name[0,7] ([7,8] name[11,17] ([17,18] name[18,19] =>[20,22] name[23,24] )[24,25] ,[25,26] name[29,36] ,[36,37] name[40,43] ([43,44] name[44,45] =>[46,48] [[49,50] name[50,51] ,[51,52] name[53,54] *[54,55] num[55,56] ][56,57] )[57,58] )[59,60] ;[60,61] name[63,70] .[70,71] name[71,78] ([78,79] name[82,88] ([88,89] name[89,90] =>[91,93] name[94,95] )[95,96] ,[96,97] name[100,107] ,[107,108] name[111,114] ([114,115] name[115,116] =>[117,119] [[120,121] name[121,122] ,[122,123] name[124,125] *[125,126] num[126,127] ][127,128] )[128,129] )[130,131] ;[131,132] name[134,148] ([148,149] name[152,158] ([158,159] name[159,160] =>[161,163] name[164,165] )[165,166] ,[166,167] name[170,177] ,[177,178] name[181,184] ([184,185] name[185,186] =>[187,189] [[190,191] name[191,192] ,[192,193] name[194,195] *[195,196] num[196,197] ][197,198] )[198,199] )[200,201] ;[201,202] name[204,211] .[211,212] name[212,226] ([226,227] name[230,236] ([236,237] name[237,238] =>[239,241] name[242,243] )[243,244] ,[244,245] name[248,255] ,[255,256] name[259,262] ([262,263] name[263,264] =>[265,267] [[268,269] name[269,270] ,[270,271] name[272,273] *[273,274] num[274,275] ][275,276] )[276,277] )[278,279] ;[279,280] comment[282,306|284,306|282,284]// const[307,312] name[313,321] =[322,323] name[324,338] ([338,339] name[339,340] ,[340,341] name[342,343] )[343,344] ;[344,345] this[347,351] .[351,352] name[352,359] ([359,360] name[360,366] ([366,367] name[367,368] =>[369,371] name[372,373] )[373,374] ,[374,375] name[376,383] )[383,384] ;[384,385] this[386,390] .[390,391] name[391,392] .[392,393] name[393,394] .[394,395] name[395,396] .[396,397] name[397,404] ([404,405] name[405,411] ([411,412] name[412,413] =>[414,416] name[417,418] )[418,419] ,[419,420] name[421,428] )[428,429] ;[429,430] name[431,438] .[438,439] name[439,449] ([449,450] this[450,454] .[454,455] name[455,460] .[460,461] name[461,468] ([468,469] name[469,470] ,[470,471] name[472,473] )[473,474] )[474,475] ;[475,476] class[478,483] name[484,485] extends[486,493] name[494,495] {[496,497] name[500,507] ([507,508] )[508,509] {[510,511] super[516,521] .[521,522] name[522,529] ([529,530] name[530,536] ([536,537] name[537,538] =>[539,541] name[542,543] )[543,544] ,[544,545] name[546,553] )[553,554] ;[554,555] }[558,559] }[560,561] this[563,567] .[567,568] name[568,581] .[581,582] name[582,585] ([585,586] this[599,603] .[603,604] name[604,620] .[637,638] name[638,642] ([642,643] name[643,652] ([652,653] this[653,657] .[657,658] name[658,663] )[663,664] ,[664,665] name[666,686] ([686,687] name[687,694] )[694,695] )[695,696] .[713,714] name[714,723] ([723,724] name[724,729] =>[730,732] {[733,734] }[752,753] )[753,754] )[763,764] end=765
```

## parses: tree

```
Program[0,765] sourceType="module"
  body[0]: ExpressionStatement[0,61]
    expression: CallExpression[0,60]
      callee: Identifier[0,7] name="compose"
      arguments[0]: CallExpression[11,25]
        callee: Identifier[11,17] name="sortBy"
        arguments: ArrowFunctionExpression[18,24] expression
          params: Identifier[18,19] name="x"
          body: Identifier[23,24] name="x"
      arguments[1]: Identifier[29,36] name="flatten"
      arguments[2]: CallExpression[40,58]
        callee: Identifier[40,43] name="map"
        arguments: ArrowFunctionExpression[44,57] expression
          params: Identifier[44,45] name="x"
          body: ArrayExpression[49,57]
            elements[0]: Identifier[50,51] name="x"
            elements[1]: BinaryExpression[53,56] operator="*"
              left: Identifier[53,54] name="x"
              right: Literal[55,56] value=2 raw="2"
  body[1]: ExpressionStatement[63,132]
    expression: CallExpression[63,131]
      callee: MemberExpression[63,78]
        object: Identifier[63,70] name="somelib"
        property: Identifier[71,78] name="compose"
      arguments[0]: CallExpression[82,96]
        callee: Identifier[82,88] name="sortBy"
        arguments: ArrowFunctionExpression[89,95] expression
          params: Identifier[89,90] name="x"
          body: Identifier[94,95] name="x"
      arguments[1]: Identifier[100,107] name="flatten"
      arguments[2]: CallExpression[111,129]
        callee: Identifier[111,114] name="map"
        arguments: ArrowFunctionExpression[115,128] expression
          params: Identifier[115,116] name="x"
          body: ArrayExpression[120,128]
            elements[0]: Identifier[121,122] name="x"
            elements[1]: BinaryExpression[124,127] operator="*"
              left: Identifier[124,125] name="x"
              right: Literal[126,127] value=2 raw="2"
  body[2]: ExpressionStatement[134,202]
    expression: CallExpression[134,201]
      callee: Identifier[134,148] name="composeFlipped"
      arguments[0]: CallExpression[152,166]
        callee: Identifier[152,158] name="sortBy"
        arguments: ArrowFunctionExpression[159,165] expression
          params: Identifier[159,160] name="x"
          body: Identifier[164,165] name="x"
      arguments[1]: Identifier[170,177] name="flatten"
      arguments[2]: CallExpression[181,199]
        callee: Identifier[181,184] name="map"
        arguments: ArrowFunctionExpression[185,198] expression
          params: Identifier[185,186] name="x"
          body: ArrayExpression[190,198]
            elements[0]: Identifier[191,192] name="x"
            elements[1]: BinaryExpression[194,197] operator="*"
              left: Identifier[194,195] name="x"
              right: Literal[196,197] value=2 raw="2"
  body[3]: ExpressionStatement[204,280]
    expression: CallExpression[204,279]
      callee: MemberExpression[204,226]
        object: Identifier[204,211] name="somelib"
        property: Identifier[212,226] name="composeFlipped"
      arguments[0]: CallExpression[230,244]
        callee: Identifier[230,236] name="sortBy"
        arguments: ArrowFunctionExpression[237,243] expression
          params: Identifier[237,238] name="x"
          body: Identifier[242,243] name="x"
      arguments[1]: Identifier[248,255] name="flatten"
      arguments[2]: CallExpression[259,277]
        callee: Identifier[259,262] name="map"
        arguments: ArrowFunctionExpression[263,276] expression
          params: Identifier[263,264] name="x"
          body: ArrayExpression[268,276]
            elements[0]: Identifier[269,270] name="x"
            elements[1]: BinaryExpression[272,275] operator="*"
              left: Identifier[272,273] name="x"
              right: Literal[274,275] value=2 raw="2"
  body[4]: VariableDeclaration[307,345] kind="const"
    declarations: VariableDeclarator[313,344]
      id: Identifier[313,321] name="hasValue"
      init: CallExpression[324,344]
        callee: Identifier[324,338] name="hasOwnProperty"
        arguments[0]: Identifier[339,340] name="a"
        arguments[1]: Identifier[342,343] name="b"
  body[5]: ExpressionStatement[347,385]
    expression: CallExpression[347,384]
      callee: MemberExpression[347,359]
        object: ThisExpression[347,351]
        property: Identifier[352,359] name="compose"
      arguments[0]: CallExpression[360,374]
        callee: Identifier[360,366] name="sortBy"
        arguments: ArrowFunctionExpression[367,373] expression
          params: Identifier[367,368] name="x"
          body: Identifier[372,373] name="x"
      arguments[1]: Identifier[376,383] name="flatten"
  body[6]: ExpressionStatement[386,430]
    expression: CallExpression[386,429]
      callee: MemberExpression[386,404]
        object: MemberExpression[386,396]
          object: MemberExpression[386,394]
            object: MemberExpression[386,392]
              object: ThisExpression[386,390]
              property: Identifier[391,392] name="a"
            property: Identifier[393,394] name="b"
          property: Identifier[395,396] name="c"
        property: Identifier[397,404] name="compose"
      arguments[0]: CallExpression[405,419]
        callee: Identifier[405,411] name="sortBy"
        arguments: ArrowFunctionExpression[412,418] expression
          params: Identifier[412,413] name="x"
          body: Identifier[417,418] name="x"
      arguments[1]: Identifier[421,428] name="flatten"
  body[7]: ExpressionStatement[431,476]
    expression: CallExpression[431,475]
      callee: MemberExpression[431,449]
        object: Identifier[431,438] name="someObj"
        property: Identifier[439,449] name="someMethod"
      arguments: CallExpression[450,474]
        callee: MemberExpression[450,468]
          object: MemberExpression[450,460]
            object: ThisExpression[450,454]
            property: Identifier[455,460] name="field"
          property: Identifier[461,468] name="compose"
        arguments[0]: Identifier[469,470] name="a"
        arguments[1]: Identifier[472,473] name="b"
  body[8]: ClassDeclaration[478,561]
    id: Identifier[484,485] name="A"
    superClass: Identifier[494,495] name="B"
    body: ClassBody[496,561]
      body: MethodDefinition[500,559] kind="method"
        key: Identifier[500,507] name="compose"
        value: FunctionExpression[507,559]
          body: BlockStatement[510,559]
            body: ExpressionStatement[516,555]
              expression: CallExpression[516,554]
                callee: MemberExpression[516,529]
                  object: Super[516,521]
                  property: Identifier[522,529] name="compose"
                arguments[0]: CallExpression[530,544]
                  callee: Identifier[530,536] name="sortBy"
                  arguments: ArrowFunctionExpression[537,543] expression
                    params: Identifier[537,538] name="x"
                    body: Identifier[542,543] name="x"
                arguments[1]: Identifier[546,553] name="flatten"
  body[9]: ExpressionStatement[563,764]
    expression: CallExpression[563,764]
      callee: MemberExpression[563,585]
        object: MemberExpression[563,581]
          object: ThisExpression[563,567]
          property: Identifier[568,581] name="subscriptions"
        property: Identifier[582,585] name="add"
      arguments: CallExpression[599,754]
        callee: MemberExpression[599,723]
          object: CallExpression[599,696]
            callee: MemberExpression[599,642]
              object: MemberExpression[599,620]
                object: ThisExpression[599,603]
                property: Identifier[604,620] name="componentUpdates"
              property: Identifier[638,642] name="pipe"
            arguments[0]: CallExpression[643,664]
              callee: Identifier[643,652] name="startWith"
              arguments: MemberExpression[653,663]
                object: ThisExpression[653,657]
                property: Identifier[658,663] name="props"
            arguments[1]: CallExpression[666,695]
              callee: Identifier[666,686] name="distinctUntilChanged"
              arguments: Identifier[687,694] name="isEqual"
          property: Identifier[714,723] name="subscribe"
        arguments: ArrowFunctionExpression[724,753]
          params: Identifier[724,729] name="props"
          body: BlockStatement[733,753]
```

## prints {"mode":"beautify"}: code

```
compose(sortBy((x) => x), flatten, map((x) => [x, x * 2]));

somelib.compose(sortBy((x) => x), flatten, map((x) => [x, x * 2]));

composeFlipped(sortBy((x) => x), flatten, map((x) => [x, x * 2]));

somelib.composeFlipped(sortBy((x) => x), flatten, map((x) => [x, x * 2]));
const hasValue = hasOwnProperty(a, b);

this.compose(sortBy((x) => x), flatten);
this.a.b.c.compose(sortBy((x) => x), flatten);
someObj.someMethod(this.field.compose(a, b));

class A extends B {
  compose() {
    super.compose(sortBy((x) => x), flatten);
  }
}

this.subscriptions.add(
  this.componentUpdates.pipe(
    startWith(this.props),
    distinctUntilChanged(isEqual)
  )
    .subscribe((props) => {})
);
```

## prints {"mode":"minify"}: code

```
compose(sortBy(x=>x),flatten,map(x=>[x,x*2]));somelib.compose(sortBy(x=>x),flatten,map(x=>[x,x*2]));composeFlipped(sortBy(x=>x),flatten,map(x=>[x,x*2]));somelib.composeFlipped(sortBy(x=>x),flatten,map(x=>[x,x*2]));const hasValue=hasOwnProperty(a,b);this.compose(sortBy(x=>x),flatten);this.a.b.c.compose(sortBy(x=>x),flatten);someObj.someMethod(this.field.compose(a,b));class A extends B{compose(){super.compose(sortBy(x=>x),flatten)}}this.subscriptions.add(this.componentUpdates.pipe(startWith(this.props),distinctUntilChanged(isEqual)).subscribe(props=>{}));
```

## prints {"mode":"copy"}: code

```
compose(
  sortBy(x => x),
  flatten,
  map(x => [x, x*2])
);

somelib.compose(
  sortBy(x => x),
  flatten,
  map(x => [x, x*2])
);

composeFlipped(
  sortBy(x => x),
  flatten,
  map(x => [x, x*2])
);

somelib.composeFlipped(
  sortBy(x => x),
  flatten,
  map(x => [x, x*2])
);

// no regression (#4602)
const hasValue = hasOwnProperty(a, b);

this.compose(sortBy(x => x), flatten);
this.a.b.c.compose(sortBy(x => x), flatten);
someObj.someMethod(this.field.compose(a, b));

class A extends B {
  compose() {
    super.compose(sortBy(x => x), flatten);
  }
}

this.subscriptions.add(
            this.componentUpdates
                .pipe(startWith(this.props), distinctUntilChanged(isEqual))
                .subscribe(props => {

                })
        )

```
