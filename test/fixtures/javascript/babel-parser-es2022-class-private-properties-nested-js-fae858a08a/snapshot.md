## tokenizes: tokens

```
class[0,5] name[6,11] {[12,13] privateId[16,18|17,18]="x" =[19,20] num[21,22] ;[22,23] privateId[26,28|27,28]="y" =[29,30] num[31,32] ;[32,33] name[37,48] ([48,49] name[49,50] =[51,52] num[53,54] ,[54,55] name[56,57] =[58,59] num[60,61] )[61,62] {[63,64] this[69,73] .[73,74] privateId[74,76|75,76]="x" =[77,78] +/-[79,80] name[80,81] ;[81,82] this[87,91] .[91,92] privateId[92,94|93,94]="y" =[95,96] +/-[97,98] name[98,99] ;[99,100] this[106,110] .[110,111] name[111,114] =[115,116] class[117,122] {[123,124] privateId[131,133|132,133]="x" =[134,135] num[136,137] ;[137,138] privateId[145,147|146,147]="y" =[148,149] num[150,151] ;[151,152] name[160,171] ([171,172] name[172,173] =[174,175] num[176,177] ,[177,178] name[179,180] =[181,182] num[183,184] )[184,185] {[186,187] this[196,200] .[200,201] privateId[201,203|202,203]="x" =[204,205] +/-[206,207] name[207,208] ;[208,209] this[218,222] .[222,223] privateId[223,225|224,225]="y" =[226,227] +/-[228,229] name[229,230] ;[230,231] }[238,239] name[247,250] name[251,252] ([252,253] )[253,254] {[255,256] return[257,263] this[264,268] .[268,269] privateId[269,271|270,271]="x" }[272,273] name[280,283] name[284,285] ([285,286] name[286,291] )[291,292] {[293,294] this[295,299] .[299,300] privateId[300,302|301,302]="x" =[303,304] +/-[305,306] name[306,311] }[312,313] name[321,324] name[325,326] ([326,327] )[327,328] {[329,330] return[331,337] this[338,342] .[342,343] privateId[343,345|344,345]="y" }[346,347] name[354,357] name[358,359] ([359,360] name[360,365] )[365,366] {[367,368] this[369,373] .[373,374] privateId[374,376|375,376]="y" =[377,378] +/-[379,380] name[380,385] }[386,387] name[395,401] ([401,402] name[402,403] )[403,404] {[405,406] return[407,413] this[414,418] .[418,419] privateId[419,421|420,421]="x" ==/!=/===/!==[422,425] name[426,427] .[427,428] privateId[428,430|429,430]="x" &&[431,433] this[434,438] .[438,439] privateId[439,441|440,441]="y" ==/!=/===/!==[442,445] name[446,447] .[447,448] privateId[448,450|449,450]="y" }[451,452] name[460,468] ([468,469] )[469,470] {[471,472] return[473,479] `[480,481] template[481,487] ${[487,489] this[490,494] .[494,495] privateId[495,497|496,497]="x" }[498,499] template[499,500] ${[500,502] this[503,507] .[507,508] privateId[508,510|509,510]="y" }[511,512] template[512,513] `[513,514] }[515,516] }[521,522] ;[522,523] }[526,527] name[531,534] name[535,536] ([536,537] )[537,538] {[539,540] return[541,547] this[548,552] .[552,553] privateId[553,555|554,555]="x" }[556,557] name[560,563] name[564,565] ([565,566] name[566,571] )[571,572] {[573,574] this[575,579] .[579,580] privateId[580,582|581,582]="x" =[583,584] +/-[585,586] name[586,591] }[592,593] name[597,600] name[601,602] ([602,603] )[603,604] {[605,606] return[607,613] this[614,618] .[618,619] privateId[619,621|620,621]="y" }[622,623] name[626,629] name[630,631] ([631,632] name[632,637] )[637,638] {[639,640] this[641,645] .[645,646] privateId[646,648|647,648]="y" =[649,650] +/-[651,652] name[652,657] }[658,659] name[663,669] ([669,670] name[670,671] )[671,672] {[673,674] return[675,681] this[682,686] .[686,687] privateId[687,689|688,689]="x" ==/!=/===/!==[690,693] name[694,695] .[695,696] privateId[696,698|697,698]="x" &&[699,701] this[702,706] .[706,707] privateId[707,709|708,709]="y" ==/!=/===/!==[710,713] name[714,715] .[715,716] privateId[716,718|717,718]="y" }[719,720] name[724,732] ([732,733] )[733,734] {[735,736] return[737,743] `[744,745] template[745,751] ${[751,753] this[754,758] .[758,759] privateId[759,761|760,761]="x" }[762,763] template[763,764] ${[764,766] this[767,771] .[771,772] privateId[772,774|773,774]="y" }[775,776] template[776,777] `[777,778] }[779,780] }[781,782] end=783
```

## parses: tree

```
Program[0,783] sourceType="module"
  body: ClassDeclaration[0,782]
    id: Identifier[6,11] name="Point"
    body: ClassBody[12,782]
      body[0]: PropertyDefinition[16,23]
        key: PrivateIdentifier[16,18] name="x"
        value: Literal[21,22] value=1 raw="1"
      body[1]: PropertyDefinition[26,33]
        key: PrivateIdentifier[26,28] name="y"
        value: Literal[31,32] value=2 raw="2"
      body[2]: MethodDefinition[37,527] kind="constructor"
        key: Identifier[37,48] name="constructor"
        value: FunctionExpression[48,527]
          params[0]: AssignmentPattern[49,54]
            left: Identifier[49,50] name="x"
            right: Literal[53,54] value=0 raw="0"
          params[1]: AssignmentPattern[56,61]
            left: Identifier[56,57] name="y"
            right: Literal[60,61] value=0 raw="0"
          body: BlockStatement[63,527]
            body[0]: ExpressionStatement[69,82]
              expression: AssignmentExpression[69,81] operator="="
                left: MemberExpression[69,76]
                  object: ThisExpression[69,73]
                  property: PrivateIdentifier[74,76] name="x"
                right: UnaryExpression[79,81] prefix operator="+"
                  argument: Identifier[80,81] name="x"
            body[1]: ExpressionStatement[87,100]
              expression: AssignmentExpression[87,99] operator="="
                left: MemberExpression[87,94]
                  object: ThisExpression[87,91]
                  property: PrivateIdentifier[92,94] name="y"
                right: UnaryExpression[97,99] prefix operator="+"
                  argument: Identifier[98,99] name="y"
            body[2]: ExpressionStatement[106,523]
              expression: AssignmentExpression[106,522] operator="="
                left: MemberExpression[106,114]
                  object: ThisExpression[106,110]
                  property: Identifier[111,114] name="foo"
                right: ClassExpression[117,522]
                  body: ClassBody[123,522]
                    body[0]: PropertyDefinition[131,138]
                      key: PrivateIdentifier[131,133] name="x"
                      value: Literal[136,137] value=1 raw="1"
                    body[1]: PropertyDefinition[145,152]
                      key: PrivateIdentifier[145,147] name="y"
                      value: Literal[150,151] value=2 raw="2"
                    body[2]: MethodDefinition[160,239] kind="constructor"
                      key: Identifier[160,171] name="constructor"
                      value: FunctionExpression[171,239]
                        params[0]: AssignmentPattern[172,177]
                          left: Identifier[172,173] name="x"
                          right: Literal[176,177] value=0 raw="0"
                        params[1]: AssignmentPattern[179,184]
                          left: Identifier[179,180] name="y"
                          right: Literal[183,184] value=0 raw="0"
                        body: BlockStatement[186,239]
                          body[0]: ExpressionStatement[196,209]
                            expression: AssignmentExpression[196,208] operator="="
                              left: MemberExpression[196,203]
                                object: ThisExpression[196,200]
                                property: PrivateIdentifier[201,203] name="x"
                              right: UnaryExpression[206,208] prefix operator="+"
                                argument: Identifier[207,208] name="x"
                          body[1]: ExpressionStatement[218,231]
                            expression: AssignmentExpression[218,230] operator="="
                              left: MemberExpression[218,225]
                                object: ThisExpression[218,222]
                                property: PrivateIdentifier[223,225] name="y"
                              right: UnaryExpression[228,230] prefix operator="+"
                                argument: Identifier[229,230] name="y"
                    body[3]: MethodDefinition[247,273] kind="get"
                      key: Identifier[251,252] name="x"
                      value: FunctionExpression[252,273]
                        body: BlockStatement[255,273]
                          body: ReturnStatement[257,271]
                            argument: MemberExpression[264,271]
                              object: ThisExpression[264,268]
                              property: PrivateIdentifier[269,271] name="x"
                    body[4]: MethodDefinition[280,313] kind="set"
                      key: Identifier[284,285] name="x"
                      value: FunctionExpression[285,313]
                        params: Identifier[286,291] name="value"
                        body: BlockStatement[293,313]
                          body: ExpressionStatement[295,311]
                            expression: AssignmentExpression[295,311] operator="="
                              left: MemberExpression[295,302]
                                object: ThisExpression[295,299]
                                property: PrivateIdentifier[300,302] name="x"
                              right: UnaryExpression[305,311] prefix operator="+"
                                argument: Identifier[306,311] name="value"
                    body[5]: MethodDefinition[321,347] kind="get"
                      key: Identifier[325,326] name="y"
                      value: FunctionExpression[326,347]
                        body: BlockStatement[329,347]
                          body: ReturnStatement[331,345]
                            argument: MemberExpression[338,345]
                              object: ThisExpression[338,342]
                              property: PrivateIdentifier[343,345] name="y"
                    body[6]: MethodDefinition[354,387] kind="set"
                      key: Identifier[358,359] name="y"
                      value: FunctionExpression[359,387]
                        params: Identifier[360,365] name="value"
                        body: BlockStatement[367,387]
                          body: ExpressionStatement[369,385]
                            expression: AssignmentExpression[369,385] operator="="
                              left: MemberExpression[369,376]
                                object: ThisExpression[369,373]
                                property: PrivateIdentifier[374,376] name="y"
                              right: UnaryExpression[379,385] prefix operator="+"
                                argument: Identifier[380,385] name="value"
                    body[7]: MethodDefinition[395,452] kind="method"
                      key: Identifier[395,401] name="equals"
                      value: FunctionExpression[401,452]
                        params: Identifier[402,403] name="p"
                        body: BlockStatement[405,452]
                          body: ReturnStatement[407,450]
                            argument: LogicalExpression[414,450] operator="&&"
                              left: BinaryExpression[414,430] operator="==="
                                left: MemberExpression[414,421]
                                  object: ThisExpression[414,418]
                                  property: PrivateIdentifier[419,421] name="x"
                                right: MemberExpression[426,430]
                                  object: Identifier[426,427] name="p"
                                  property: PrivateIdentifier[428,430] name="x"
                              right: BinaryExpression[434,450] operator="==="
                                left: MemberExpression[434,441]
                                  object: ThisExpression[434,438]
                                  property: PrivateIdentifier[439,441] name="y"
                                right: MemberExpression[446,450]
                                  object: Identifier[446,447] name="p"
                                  property: PrivateIdentifier[448,450] name="y"
                    body[8]: MethodDefinition[460,516] kind="method"
                      key: Identifier[460,468] name="toString"
                      value: FunctionExpression[468,516]
                        body: BlockStatement[471,516]
                          body: ReturnStatement[473,514]
                            argument: TemplateLiteral[480,514]
                              quasis[0]: TemplateElement[481,487] value={"raw":"Point<","cooked":"Point<"}
                              quasis[1]: TemplateElement[499,500] value={"raw":",","cooked":","}
                              quasis[2]: TemplateElement[512,513] value={"raw":">","cooked":">"} tail
                              expressions[0]: MemberExpression[490,497]
                                object: ThisExpression[490,494]
                                property: PrivateIdentifier[495,497] name="x"
                              expressions[1]: MemberExpression[503,510]
                                object: ThisExpression[503,507]
                                property: PrivateIdentifier[508,510] name="y"
      body[3]: MethodDefinition[531,557] kind="get"
        key: Identifier[535,536] name="x"
        value: FunctionExpression[536,557]
          body: BlockStatement[539,557]
            body: ReturnStatement[541,555]
              argument: MemberExpression[548,555]
                object: ThisExpression[548,552]
                property: PrivateIdentifier[553,555] name="x"
      body[4]: MethodDefinition[560,593] kind="set"
        key: Identifier[564,565] name="x"
        value: FunctionExpression[565,593]
          params: Identifier[566,571] name="value"
          body: BlockStatement[573,593]
            body: ExpressionStatement[575,591]
              expression: AssignmentExpression[575,591] operator="="
                left: MemberExpression[575,582]
                  object: ThisExpression[575,579]
                  property: PrivateIdentifier[580,582] name="x"
                right: UnaryExpression[585,591] prefix operator="+"
                  argument: Identifier[586,591] name="value"
      body[5]: MethodDefinition[597,623] kind="get"
        key: Identifier[601,602] name="y"
        value: FunctionExpression[602,623]
          body: BlockStatement[605,623]
            body: ReturnStatement[607,621]
              argument: MemberExpression[614,621]
                object: ThisExpression[614,618]
                property: PrivateIdentifier[619,621] name="y"
      body[6]: MethodDefinition[626,659] kind="set"
        key: Identifier[630,631] name="y"
        value: FunctionExpression[631,659]
          params: Identifier[632,637] name="value"
          body: BlockStatement[639,659]
            body: ExpressionStatement[641,657]
              expression: AssignmentExpression[641,657] operator="="
                left: MemberExpression[641,648]
                  object: ThisExpression[641,645]
                  property: PrivateIdentifier[646,648] name="y"
                right: UnaryExpression[651,657] prefix operator="+"
                  argument: Identifier[652,657] name="value"
      body[7]: MethodDefinition[663,720] kind="method"
        key: Identifier[663,669] name="equals"
        value: FunctionExpression[669,720]
          params: Identifier[670,671] name="p"
          body: BlockStatement[673,720]
            body: ReturnStatement[675,718]
              argument: LogicalExpression[682,718] operator="&&"
                left: BinaryExpression[682,698] operator="==="
                  left: MemberExpression[682,689]
                    object: ThisExpression[682,686]
                    property: PrivateIdentifier[687,689] name="x"
                  right: MemberExpression[694,698]
                    object: Identifier[694,695] name="p"
                    property: PrivateIdentifier[696,698] name="x"
                right: BinaryExpression[702,718] operator="==="
                  left: MemberExpression[702,709]
                    object: ThisExpression[702,706]
                    property: PrivateIdentifier[707,709] name="y"
                  right: MemberExpression[714,718]
                    object: Identifier[714,715] name="p"
                    property: PrivateIdentifier[716,718] name="y"
      body[8]: MethodDefinition[724,780] kind="method"
        key: Identifier[724,732] name="toString"
        value: FunctionExpression[732,780]
          body: BlockStatement[735,780]
            body: ReturnStatement[737,778]
              argument: TemplateLiteral[744,778]
                quasis[0]: TemplateElement[745,751] value={"raw":"Point<","cooked":"Point<"}
                quasis[1]: TemplateElement[763,764] value={"raw":",","cooked":","}
                quasis[2]: TemplateElement[776,777] value={"raw":">","cooked":">"} tail
                expressions[0]: MemberExpression[754,761]
                  object: ThisExpression[754,758]
                  property: PrivateIdentifier[759,761] name="x"
                expressions[1]: MemberExpression[767,774]
                  object: ThisExpression[767,771]
                  property: PrivateIdentifier[772,774] name="y"
```

## prints {"mode":"beautify"}: code

```
class Point {
  #x=1;
  #y=2;
  constructor(x = 0, y = 0) {
    this.#x = +x;
    this.#y = +y;
    this.foo =
      class {
        #x=1;
        #y=2;
        constructor(x = 0, y = 0) {
          this.#x = +x;
          this.#y = +y;
        }
        get x() {
          return this.#x;
        }
        set x(value) {
          this.#x = +value;
        }
        get y() {
          return this.#y;
        }
        set y(value) {
          this.#y = +value;
        }
        equals(p) {
          return this.#x === p.#x && this.#y === p.#y;
        }
        toString() {
          return `Point<${this.#x},${this.#y}>`;
        }
      };
  }
  get x() {
    return this.#x;
  }
  set x(value) {
    this.#x = +value;
  }
  get y() {
    return this.#y;
  }
  set y(value) {
    this.#y = +value;
  }
  equals(p) {
    return this.#x === p.#x && this.#y === p.#y;
  }
  toString() {
    return `Point<${this.#x},${this.#y}>`;
  }
}
```

## prints {"mode":"minify"}: code

```
class Point{#x=1;#y=2;constructor(x=0,y=0){this.#x=+x;this.#y=+y;this.foo=class{#x=1;#y=2;constructor(x=0,y=0){this.#x=+x;this.#y=+y}get x(){return this.#x}set x(value){this.#x=+value}get y(){return this.#y}set y(value){this.#y=+value}equals(p){return this.#x===p.#x&&this.#y===p.#y}toString(){return`Point<${this.#x},${this.#y}>`}}}get x(){return this.#x}set x(value){this.#x=+value}get y(){return this.#y}set y(value){this.#y=+value}equals(p){return this.#x===p.#x&&this.#y===p.#y}toString(){return`Point<${this.#x},${this.#y}>`}}
```

## prints {"mode":"copy"}: code

```
class Point {
  #x = 1;
  #y = 2;

  constructor(x = 0, y = 0) {
    this.#x = +x;
    this.#y = +y;

    this.foo = class {
      #x = 1;
      #y = 2;

      constructor(x = 0, y = 0) {
        this.#x = +x;
        this.#y = +y;
      }

      get x() { return this.#x }
      set x(value) { this.#x = +value }

      get y() { return this.#y }
      set y(value) { this.#y = +value }

      equals(p) { return this.#x === p.#x && this.#y === p.#y }

      toString() { return `Point<${ this.#x },${ this.#y }>` }
    };
  }

  get x() { return this.#x }
  set x(value) { this.#x = +value }

  get y() { return this.#y }
  set y(value) { this.#y = +value }

  equals(p) { return this.#x === p.#x && this.#y === p.#y }

  toString() { return `Point<${ this.#x },${ this.#y }>` }
}

```
