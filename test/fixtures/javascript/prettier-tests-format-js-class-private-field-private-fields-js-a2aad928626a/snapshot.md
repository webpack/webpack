## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="x" ;[12,13] privateId[14,16|15,16]="y" ;[16,17] }[18,19] class[20,25] name[26,27] {[28,29] privateId[30,32|31,32]="x" =[33,34] num[35,36] ;[36,37] privateId[38,40|39,40]="y" =[41,42] num[43,44] ;[44,45] }[46,47] class[49,54] name[55,56] {[57,58] name[61,67] privateId[68,70|69,70]="x" ;[70,71] name[74,80] privateId[81,83|82,83]="y" =[84,85] num[86,87] ;[87,88] }[89,90] class[92,97] name[98,99] {[100,101] privateId[104,106|105,106]="x" privateId[109,111|110,111]="y" }[112,113] class[115,120] name[121,126] {[127,128] privateId[131,133|132,133]="x" =[134,135] num[136,137] ;[137,138] privateId[141,143|142,143]="y" =[144,145] num[146,147] ;[147,148] name[152,163] ([163,164] name[164,165] =[166,167] num[168,169] ,[169,170] name[171,172] =[173,174] num[175,176] )[176,177] {[178,179] this[184,188] .[188,189] privateId[189,191|190,191]="x" =[192,193] +/-[194,195] name[195,196] ;[196,197] this[202,206] .[206,207] privateId[207,209|208,209]="y" =[210,211] +/-[212,213] name[213,214] ;[214,215] }[218,219] name[223,226] name[227,228] ([228,229] )[229,230] {[231,232] return[233,239] this[240,244] .[244,245] privateId[245,247|246,247]="x" }[248,249] name[252,255] name[256,257] ([257,258] name[258,263] )[263,264] {[265,266] this[267,271] .[271,272] privateId[272,274|273,274]="x" =[275,276] +/-[277,278] name[278,283] }[284,285] name[289,292] name[293,294] ([294,295] )[295,296] {[297,298] return[299,305] this[306,310] .[310,311] privateId[311,313|312,313]="y" }[314,315] name[318,321] name[322,323] ([323,324] name[324,329] )[329,330] {[331,332] this[333,337] .[337,338] privateId[338,340|339,340]="y" =[341,342] +/-[343,344] name[344,349] }[350,351] name[355,361] ([361,362] name[362,363] )[363,364] {[365,366] return[367,373] this[374,378] .[378,379] privateId[379,381|380,381]="x" ==/!=/===/!==[382,385] name[386,387] .[387,388] privateId[388,390|389,390]="x" &&[391,393] this[394,398] .[398,399] privateId[399,401|400,401]="y" ==/!=/===/!==[402,405] name[406,407] .[407,408] privateId[408,410|409,410]="y" }[411,412] name[416,424] ([424,425] )[425,426] {[427,428] return[429,435] `[436,437] template[437,443] ${[443,445] this[446,450] .[450,451] privateId[451,453|452,453]="x" }[454,455] template[455,456] ${[456,458] this[459,463] .[463,464] privateId[464,466|465,466]="y" }[467,468] template[468,469] `[469,470] }[471,472] }[473,474] class[476,481] name[482,483] {[484,485] name[488,493] privateId[494,496|495,496]="a" ([496,497] )[497,498] {[499,500] }[500,501] privateId[504,506|505,506]="b" ([506,507] )[507,508] {[509,510] }[510,511] name[514,517] privateId[518,520|519,520]="c" ([520,521] )[521,522] {[523,524] }[524,525] name[528,531] privateId[532,534|533,534]="c" ([534,535] name[535,538] )[538,539] {[540,541] }[541,542] *[545,546] privateId[546,548|547,548]="d" ([548,549] )[549,550] {[551,552] }[552,553] name[556,561] *[562,563] privateId[563,565|564,565]="e" ([565,566] )[566,567] {[568,569] }[569,570] name[573,576] privateId[577,579|578,579]="f" ([579,580] )[580,581] {[582,583] }[583,584] name[587,590] privateId[591,593|592,593]="f" ([593,594] name[594,597] )[597,598] {[599,600] }[600,601] }[602,603] class[605,610] name[611,612] {[613,614] privateId[617,622|618,622]="func" ([622,623] name[623,625] ,[625,626] {[627,628] name[629,633] :[633,634] {[635,636] name[637,642] }[643,644] }[645,646] )[646,647] {[648,649] return[654,660] name[661,663] +/-[664,665] name[666,671] ;[671,672] }[675,676] }[677,678] end=679
```

## parses: tree

```
Program[0,679] sourceType="module"
  body[0]: ClassDeclaration[0,19]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,19]
      body[0]: PropertyDefinition[10,13]
        key: PrivateIdentifier[10,12] name="x"
      body[1]: PropertyDefinition[14,17]
        key: PrivateIdentifier[14,16] name="y"
  body[1]: ClassDeclaration[20,47]
    id: Identifier[26,27] name="B"
    body: ClassBody[28,47]
      body[0]: PropertyDefinition[30,37]
        key: PrivateIdentifier[30,32] name="x"
        value: Literal[35,36] value=0 raw="0"
      body[1]: PropertyDefinition[38,45]
        key: PrivateIdentifier[38,40] name="y"
        value: Literal[43,44] value=1 raw="1"
  body[2]: ClassDeclaration[49,90]
    id: Identifier[55,56] name="C"
    body: ClassBody[57,90]
      body[0]: PropertyDefinition[61,71] static
        key: PrivateIdentifier[68,70] name="x"
      body[1]: PropertyDefinition[74,88] static
        key: PrivateIdentifier[81,83] name="y"
        value: Literal[86,87] value=1 raw="1"
  body[3]: ClassDeclaration[92,113]
    id: Identifier[98,99] name="D"
    body: ClassBody[100,113]
      body[0]: PropertyDefinition[104,106]
        key: PrivateIdentifier[104,106] name="x"
      body[1]: PropertyDefinition[109,111]
        key: PrivateIdentifier[109,111] name="y"
  body[4]: ClassDeclaration[115,474]
    id: Identifier[121,126] name="Point"
    body: ClassBody[127,474]
      body[0]: PropertyDefinition[131,138]
        key: PrivateIdentifier[131,133] name="x"
        value: Literal[136,137] value=1 raw="1"
      body[1]: PropertyDefinition[141,148]
        key: PrivateIdentifier[141,143] name="y"
        value: Literal[146,147] value=2 raw="2"
      body[2]: MethodDefinition[152,219] kind="constructor"
        key: Identifier[152,163] name="constructor"
        value: FunctionExpression[163,219]
          params[0]: AssignmentPattern[164,169]
            left: Identifier[164,165] name="x"
            right: Literal[168,169] value=0 raw="0"
          params[1]: AssignmentPattern[171,176]
            left: Identifier[171,172] name="y"
            right: Literal[175,176] value=0 raw="0"
          body: BlockStatement[178,219]
            body[0]: ExpressionStatement[184,197]
              expression: AssignmentExpression[184,196] operator="="
                left: MemberExpression[184,191]
                  object: ThisExpression[184,188]
                  property: PrivateIdentifier[189,191] name="x"
                right: UnaryExpression[194,196] prefix operator="+"
                  argument: Identifier[195,196] name="x"
            body[1]: ExpressionStatement[202,215]
              expression: AssignmentExpression[202,214] operator="="
                left: MemberExpression[202,209]
                  object: ThisExpression[202,206]
                  property: PrivateIdentifier[207,209] name="y"
                right: UnaryExpression[212,214] prefix operator="+"
                  argument: Identifier[213,214] name="y"
      body[3]: MethodDefinition[223,249] kind="get"
        key: Identifier[227,228] name="x"
        value: FunctionExpression[228,249]
          body: BlockStatement[231,249]
            body: ReturnStatement[233,247]
              argument: MemberExpression[240,247]
                object: ThisExpression[240,244]
                property: PrivateIdentifier[245,247] name="x"
      body[4]: MethodDefinition[252,285] kind="set"
        key: Identifier[256,257] name="x"
        value: FunctionExpression[257,285]
          params: Identifier[258,263] name="value"
          body: BlockStatement[265,285]
            body: ExpressionStatement[267,283]
              expression: AssignmentExpression[267,283] operator="="
                left: MemberExpression[267,274]
                  object: ThisExpression[267,271]
                  property: PrivateIdentifier[272,274] name="x"
                right: UnaryExpression[277,283] prefix operator="+"
                  argument: Identifier[278,283] name="value"
      body[5]: MethodDefinition[289,315] kind="get"
        key: Identifier[293,294] name="y"
        value: FunctionExpression[294,315]
          body: BlockStatement[297,315]
            body: ReturnStatement[299,313]
              argument: MemberExpression[306,313]
                object: ThisExpression[306,310]
                property: PrivateIdentifier[311,313] name="y"
      body[6]: MethodDefinition[318,351] kind="set"
        key: Identifier[322,323] name="y"
        value: FunctionExpression[323,351]
          params: Identifier[324,329] name="value"
          body: BlockStatement[331,351]
            body: ExpressionStatement[333,349]
              expression: AssignmentExpression[333,349] operator="="
                left: MemberExpression[333,340]
                  object: ThisExpression[333,337]
                  property: PrivateIdentifier[338,340] name="y"
                right: UnaryExpression[343,349] prefix operator="+"
                  argument: Identifier[344,349] name="value"
      body[7]: MethodDefinition[355,412] kind="method"
        key: Identifier[355,361] name="equals"
        value: FunctionExpression[361,412]
          params: Identifier[362,363] name="p"
          body: BlockStatement[365,412]
            body: ReturnStatement[367,410]
              argument: LogicalExpression[374,410] operator="&&"
                left: BinaryExpression[374,390] operator="==="
                  left: MemberExpression[374,381]
                    object: ThisExpression[374,378]
                    property: PrivateIdentifier[379,381] name="x"
                  right: MemberExpression[386,390]
                    object: Identifier[386,387] name="p"
                    property: PrivateIdentifier[388,390] name="x"
                right: BinaryExpression[394,410] operator="==="
                  left: MemberExpression[394,401]
                    object: ThisExpression[394,398]
                    property: PrivateIdentifier[399,401] name="y"
                  right: MemberExpression[406,410]
                    object: Identifier[406,407] name="p"
                    property: PrivateIdentifier[408,410] name="y"
      body[8]: MethodDefinition[416,472] kind="method"
        key: Identifier[416,424] name="toString"
        value: FunctionExpression[424,472]
          body: BlockStatement[427,472]
            body: ReturnStatement[429,470]
              argument: TemplateLiteral[436,470]
                quasis[0]: TemplateElement[437,443] value={"raw":"Point<","cooked":"Point<"}
                quasis[1]: TemplateElement[455,456] value={"raw":",","cooked":","}
                quasis[2]: TemplateElement[468,469] value={"raw":">","cooked":">"} tail
                expressions[0]: MemberExpression[446,453]
                  object: ThisExpression[446,450]
                  property: PrivateIdentifier[451,453] name="x"
                expressions[1]: MemberExpression[459,466]
                  object: ThisExpression[459,463]
                  property: PrivateIdentifier[464,466] name="y"
  body[5]: ClassDeclaration[476,603]
    id: Identifier[482,483] name="E"
    body: ClassBody[484,603]
      body[0]: MethodDefinition[488,501] kind="method"
        key: PrivateIdentifier[494,496] name="a"
        value: FunctionExpression[496,501] async
          body: BlockStatement[499,501]
      body[1]: MethodDefinition[504,511] kind="method"
        key: PrivateIdentifier[504,506] name="b"
        value: FunctionExpression[506,511]
          body: BlockStatement[509,511]
      body[2]: MethodDefinition[514,525] kind="get"
        key: PrivateIdentifier[518,520] name="c"
        value: FunctionExpression[520,525]
          body: BlockStatement[523,525]
      body[3]: MethodDefinition[528,542] kind="set"
        key: PrivateIdentifier[532,534] name="c"
        value: FunctionExpression[534,542]
          params: Identifier[535,538] name="bar"
          body: BlockStatement[540,542]
      body[4]: MethodDefinition[545,553] kind="method"
        key: PrivateIdentifier[546,548] name="d"
        value: FunctionExpression[548,553] generator
          body: BlockStatement[551,553]
      body[5]: MethodDefinition[556,570] kind="method"
        key: PrivateIdentifier[563,565] name="e"
        value: FunctionExpression[565,570] generator async
          body: BlockStatement[568,570]
      body[6]: MethodDefinition[573,584] kind="get"
        key: PrivateIdentifier[577,579] name="f"
        value: FunctionExpression[579,584]
          body: BlockStatement[582,584]
      body[7]: MethodDefinition[587,601] kind="set"
        key: PrivateIdentifier[591,593] name="f"
        value: FunctionExpression[593,601]
          params: Identifier[594,597] name="taz"
          body: BlockStatement[599,601]
  body[6]: ClassDeclaration[605,678]
    id: Identifier[611,612] name="F"
    body: ClassBody[613,678]
      body: MethodDefinition[617,676] kind="method"
        key: PrivateIdentifier[617,622] name="func"
        value: FunctionExpression[622,676]
          params[0]: Identifier[623,625] name="id"
          params[1]: ObjectPattern[627,646]
            properties: Property[629,644] kind="init"
              key: Identifier[629,633] name="blog"
              value: ObjectPattern[635,644]
                properties: Property[637,642] shorthand kind="init"
                  key: Identifier[637,642] name="title"
                  value: Identifier[637,642] name="title"
          body: BlockStatement[648,676]
            body: ReturnStatement[654,672]
              argument: BinaryExpression[661,671] operator="+"
                left: Identifier[661,663] name="id"
                right: Identifier[666,671] name="title"
```

## prints {"mode":"beautify"}: code

```
class A {
  #x;
  #y;
}
class B {
  #x=0;
  #y=1;
}

class C {
  static #x;
  static #y=1;
}

class D {
  #x;
  #y;
}

class Point {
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
}

class E {
  async #a() {}
  #b() {}
  get #c() {}
  set #c(bar) {}
  * #d() {}
  async* #e() {}
  get #f() {}
  set #f(taz) {}
}

class F {
  #func(id, { blog: { title } }) {
    return id + title;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{#x;#y}class B{#x=0;#y=1}class C{static#x;static#y=1}class D{#x;#y}class Point{#x=1;#y=2;constructor(x=0,y=0){this.#x=+x;this.#y=+y}get x(){return this.#x}set x(value){this.#x=+value}get y(){return this.#y}set y(value){this.#y=+value}equals(p){return this.#x===p.#x&&this.#y===p.#y}toString(){return`Point<${this.#x},${this.#y}>`}}class E{async#a(){}#b(){}get#c(){}set#c(bar){}*#d(){}async*#e(){}get#f(){}set#f(taz){}}class F{#func(id,{blog:{title}}){return id+title}}
```

## prints {"mode":"copy"}: code

```
class A { #x; #y; }
class B { #x = 0; #y = 1; }

class C {
  static #x;
  static #y = 1;
}

class D {
  #x
  #y
}

class Point {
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
}

class E {
  async #a() {}
  #b() {}
  get #c() {}
  set #c(bar) {}
  *#d() {}
  async *#e() {}
  get #f() {}
  set #f(taz) {}
}

class F {
  #func(id, { blog: { title } }) {
    return id + title;
  }
}

```
