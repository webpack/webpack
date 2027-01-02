## tokenizes: tokens

```
class[0,5] name[6,11] {[12,13] privateId[15,21|16,21]="value" =[22,23] num[24,25] ;[25,26] privateId[28,34|29,34]="other" =[35,36] num[37,38] ;[38,39] name[41,44] ([44,45] )[45,46] {[47,48] return[51,57] this[58,62] .[62,63] privateId[63,69|64,69]="value" +/-[70,71] this[72,76] .[76,77] privateId[77,83|78,83]="other" ;[83,84] }[86,87] }[88,89] class[90,95] name[96,102] {[103,104] privateId[106,116|107,116]="different" =[117,118] num[119,120] ;[120,121] name[123,127] ([127,128] )[128,129] {[130,131] return[134,140] this[141,145] .[145,146] privateId[146,156|147,156]="different" ;[156,157] }[159,160] comment[162,209|164,209|162,164]// name[211,217] ([217,218] )[218,219] {[220,221] return[224,230] class[231,236] {[237,238] privateId[242,248|243,248]="inner" =[249,250] num[251,252] ;[252,253] name[257,260] ([260,261] name[261,267] )[267,268] {[269,270] return[275,281] name[282,288] .[288,289] privateId[289,299|290,299]="different" +/-[300,301] this[302,306] .[306,307] privateId[307,313|308,313]="inner" ;[313,314] }[318,319] }[322,323] ;[323,324] }[326,327] }[328,329] class[330,335] name[336,341] {[342,343] privateId[345,351|346,351]="inner" =[352,353] num[354,355] ;[355,356] name[358,362] ([362,363] )[363,364] {[365,366] return[369,375] this[376,380] .[380,381] privateId[381,387|382,387]="inner" ;[387,388] }[390,391] }[392,393] comment[394,468|396,468|394,396]// class[469,474] name[475,480] {[481,482] privateId[484,489|485,489]="same" =[490,491] num[492,493] ;[493,494] name[496,500] ([500,501] )[501,502] {[503,504] const[507,512] name[513,517] =[518,519] name[520,525] =>[526,528] name[529,534] .[534,535] privateId[535,540|536,540]="same" ;[540,541] return[544,550] class[551,556] {[557,558] privateId[562,567|563,567]="same" =[568,569] num[570,571] ;[571,572] name[576,579] ([579,580] name[580,585] )[585,586] {[587,588] return[593,599] name[600,604] ([604,605] name[605,610] )[610,611] *[612,613] num[614,616] +/-[617,618] this[619,623] .[623,624] privateId[624,629|625,629]="same" ;[629,630] }[634,635] }[638,639] ;[639,640] }[642,643] }[644,645] class[646,651] name[652,661] {[662,663] privateId[665,670|666,670]="kept" =[671,672] num[673,674] ;[674,675] name[677,681] ([681,682] name[682,686] )[686,687] {[688,689] return[692,698] name[699,703] ([703,704] name[704,708] )[708,709] ;[709,710] }[712,713] }[714,715] const[717,722] name[723,729] =[730,731] new[732,735] name[736,742] ([742,743] )[743,744] ;[744,745] const[746,751] name[752,757] =[758,759] new[760,763] name[764,769] ([769,770] )[770,771] ;[771,772] name[773,780] .[780,781] name[781,784] ([784,785] new[785,788] name[789,794] ([794,795] )[795,796] .[796,797] name[797,800] ([800,801] )[801,802] ,[802,803] name[804,810] .[810,811] name[811,815] ([815,816] )[816,817] ,[817,818] new[819,822] name[823,828] ([828,829] )[829,830] .[830,831] name[831,835] ([835,836] )[836,837] )[837,838] ;[838,839] name[840,847] .[847,848] name[848,851] ([851,852] new[852,855] ([856,857] name[857,863] .[863,864] name[864,870] ([870,871] )[871,872] )[872,873] ([873,874] )[874,875] .[875,876] name[876,879] ([879,880] name[880,886] )[886,887] )[887,888] ;[888,889] name[890,897] .[897,898] name[898,901] ([901,902] new[902,905] ([906,907] name[907,912] .[912,913] name[913,917] ([917,918] )[918,919] )[919,920] ([920,921] )[921,922] .[922,923] name[923,926] ([926,927] name[927,932] )[932,933] )[933,934] ;[934,935] name[936,943] .[943,944] name[944,947] ([947,948] new[948,951] name[952,961] ([961,962] )[962,963] .[963,964] name[964,968] ([968,969] string[969,981|970,980]="this.#kept" )[981,982] )[982,983] ;[983,984] end=985
```

## parses: tree

```
Program[0,985] sourceType="module"
  body[0]: ClassDeclaration[0,89]
    id: Identifier[6,11] name="First"
    body: ClassBody[12,89]
      body[0]: PropertyDefinition[15,26]
        key: PrivateIdentifier[15,21] name="value"
        value: Literal[24,25] value=1 raw="1"
      body[1]: PropertyDefinition[28,39]
        key: PrivateIdentifier[28,34] name="other"
        value: Literal[37,38] value=2 raw="2"
      body[2]: MethodDefinition[41,87] kind="method"
        key: Identifier[41,44] name="sum"
        value: FunctionExpression[44,87]
          body: BlockStatement[47,87]
            body: ReturnStatement[51,84]
              argument: BinaryExpression[58,83] operator="+"
                left: MemberExpression[58,69]
                  object: ThisExpression[58,62]
                  property: PrivateIdentifier[63,69] name="value"
                right: MemberExpression[72,83]
                  object: ThisExpression[72,76]
                  property: PrivateIdentifier[77,83] name="other"
  body[1]: ClassDeclaration[90,329]
    id: Identifier[96,102] name="Second"
    body: ClassBody[103,329]
      body[0]: PropertyDefinition[106,121]
        key: PrivateIdentifier[106,116] name="different"
        value: Literal[119,120] value=3 raw="3"
      body[1]: MethodDefinition[123,160] kind="method"
        key: Identifier[123,127] name="read"
        value: FunctionExpression[127,160]
          body: BlockStatement[130,160]
            body: ReturnStatement[134,157]
              argument: MemberExpression[141,156]
                object: ThisExpression[141,145]
                property: PrivateIdentifier[146,156] name="different"
      body[2]: MethodDefinition[211,327] kind="method"
        key: Identifier[211,217] name="nested"
        value: FunctionExpression[217,327]
          body: BlockStatement[220,327]
            body: ReturnStatement[224,324]
              argument: ClassExpression[231,323]
                body: ClassBody[237,323]
                  body[0]: PropertyDefinition[242,253]
                    key: PrivateIdentifier[242,248] name="inner"
                    value: Literal[251,252] value=4 raw="4"
                  body[1]: MethodDefinition[257,319] kind="method"
                    key: Identifier[257,260] name="add"
                    value: FunctionExpression[260,319]
                      params: Identifier[261,267] name="second"
                      body: BlockStatement[269,319]
                        body: ReturnStatement[275,314]
                          argument: BinaryExpression[282,313] operator="+"
                            left: MemberExpression[282,299]
                              object: Identifier[282,288] name="second"
                              property: PrivateIdentifier[289,299] name="different"
                            right: MemberExpression[302,313]
                              object: ThisExpression[302,306]
                              property: PrivateIdentifier[307,313] name="inner"
  body[2]: ClassDeclaration[330,393]
    id: Identifier[336,341] name="Third"
    body: ClassBody[342,393]
      body[0]: PropertyDefinition[345,356]
        key: PrivateIdentifier[345,351] name="inner"
        value: Literal[354,355] value=5 raw="5"
      body[1]: MethodDefinition[358,391] kind="method"
        key: Identifier[358,362] name="read"
        value: FunctionExpression[362,391]
          body: BlockStatement[365,391]
            body: ReturnStatement[369,388]
              argument: MemberExpression[376,387]
                object: ThisExpression[376,380]
                property: PrivateIdentifier[381,387] name="inner"
  body[3]: ClassDeclaration[469,645]
    id: Identifier[475,480] name="Outer"
    body: ClassBody[481,645]
      body[0]: PropertyDefinition[484,494]
        key: PrivateIdentifier[484,489] name="same"
        value: Literal[492,493] value=6 raw="6"
      body[1]: MethodDefinition[496,643] kind="method"
        key: Identifier[496,500] name="make"
        value: FunctionExpression[500,643]
          body: BlockStatement[503,643]
            body[0]: VariableDeclaration[507,541] kind="const"
              declarations: VariableDeclarator[513,540]
                id: Identifier[513,517] name="read"
                init: ArrowFunctionExpression[520,540] expression
                  params: Identifier[520,525] name="outer"
                  body: MemberExpression[529,540]
                    object: Identifier[529,534] name="outer"
                    property: PrivateIdentifier[535,540] name="same"
            body[1]: ReturnStatement[544,640]
              argument: ClassExpression[551,639]
                body: ClassBody[557,639]
                  body[0]: PropertyDefinition[562,572]
                    key: PrivateIdentifier[562,567] name="same"
                    value: Literal[570,571] value=7 raw="7"
                  body[1]: MethodDefinition[576,635] kind="method"
                    key: Identifier[576,579] name="add"
                    value: FunctionExpression[579,635]
                      params: Identifier[580,585] name="outer"
                      body: BlockStatement[587,635]
                        body: ReturnStatement[593,630]
                          argument: BinaryExpression[600,629] operator="+"
                            left: BinaryExpression[600,616] operator="*"
                              left: CallExpression[600,611]
                                callee: Identifier[600,604] name="read"
                                arguments: Identifier[605,610] name="outer"
                              right: Literal[614,616] value=10 raw="10"
                            right: MemberExpression[619,629]
                              object: ThisExpression[619,623]
                              property: PrivateIdentifier[624,629] name="same"
  body[4]: ClassDeclaration[646,715]
    id: Identifier[652,661] name="Evaluated"
    body: ClassBody[662,715]
      body[0]: PropertyDefinition[665,675]
        key: PrivateIdentifier[665,670] name="kept"
        value: Literal[673,674] value=8 raw="8"
      body[1]: MethodDefinition[677,713] kind="method"
        key: Identifier[677,681] name="read"
        value: FunctionExpression[681,713]
          params: Identifier[682,686] name="code"
          body: BlockStatement[688,713]
            body: ReturnStatement[692,710]
              argument: CallExpression[699,709]
                callee: Identifier[699,703] name="eval"
                arguments: Identifier[704,708] name="code"
  body[5]: VariableDeclaration[717,745] kind="const"
    declarations: VariableDeclarator[723,744]
      id: Identifier[723,729] name="second"
      init: NewExpression[732,744]
        callee: Identifier[736,742] name="Second"
  body[6]: VariableDeclaration[746,772] kind="const"
    declarations: VariableDeclarator[752,771]
      id: Identifier[752,757] name="outer"
      init: NewExpression[760,771]
        callee: Identifier[764,769] name="Outer"
  body[7]: ExpressionStatement[773,839]
    expression: CallExpression[773,838]
      callee: MemberExpression[773,784]
        object: Identifier[773,780] name="console"
        property: Identifier[781,784] name="log"
      arguments[0]: CallExpression[785,802]
        callee: MemberExpression[785,800]
          object: NewExpression[785,796]
            callee: Identifier[789,794] name="First"
          property: Identifier[797,800] name="sum"
      arguments[1]: CallExpression[804,817]
        callee: MemberExpression[804,815]
          object: Identifier[804,810] name="second"
          property: Identifier[811,815] name="read"
      arguments[2]: CallExpression[819,837]
        callee: MemberExpression[819,835]
          object: NewExpression[819,830]
            callee: Identifier[823,828] name="Third"
          property: Identifier[831,835] name="read"
  body[8]: ExpressionStatement[840,889]
    expression: CallExpression[840,888]
      callee: MemberExpression[840,851]
        object: Identifier[840,847] name="console"
        property: Identifier[848,851] name="log"
      arguments: CallExpression[852,887]
        callee: MemberExpression[852,879]
          object: NewExpression[852,875]
            callee: CallExpression[857,872]
              callee: MemberExpression[857,870]
                object: Identifier[857,863] name="second"
                property: Identifier[864,870] name="nested"
          property: Identifier[876,879] name="add"
        arguments: Identifier[880,886] name="second"
  body[9]: ExpressionStatement[890,935]
    expression: CallExpression[890,934]
      callee: MemberExpression[890,901]
        object: Identifier[890,897] name="console"
        property: Identifier[898,901] name="log"
      arguments: CallExpression[902,933]
        callee: MemberExpression[902,926]
          object: NewExpression[902,922]
            callee: CallExpression[907,919]
              callee: MemberExpression[907,917]
                object: Identifier[907,912] name="outer"
                property: Identifier[913,917] name="make"
          property: Identifier[923,926] name="add"
        arguments: Identifier[927,932] name="outer"
  body[10]: ExpressionStatement[936,984]
    expression: CallExpression[936,983]
      callee: MemberExpression[936,947]
        object: Identifier[936,943] name="console"
        property: Identifier[944,947] name="log"
      arguments: CallExpression[948,982]
        callee: MemberExpression[948,968]
          object: NewExpression[948,963]
            callee: Identifier[952,961] name="Evaluated"
          property: Identifier[964,968] name="read"
        arguments: Literal[969,981] value="this.#kept" raw="\"this.#kept\""
```

## prints {"mode":"beautify"}: code

```
class First {
  #value=1;
  #other=2;
  sum() {
    return this.#value + this.#other;
  }
}
class Second {
  #different=3;
  read() {
    return this.#different;
  }
  nested() {
    return class {
      #inner=4;
      add(second) {
        return second.#different + this.#inner;
      }
    };
  }
}
class Third {
  #inner=5;
  read() {
    return this.#inner;
  }
}
class Outer {
  #same=6;
  make() {
    const read = (outer) => outer.#same;
    return class {
      #same=7;
      add(outer) {
        return read(outer) * 10 + this.#same;
      }
    };
  }
}
class Evaluated {
  #kept=8;
  read(code) {
    return eval(code);
  }
}

const second = new Second();
const outer = new Outer();
console.log((new First()).sum(), second.read(), (new Third()).read());
console.log((new (second.nested())()).add(second));
console.log((new (outer.make())()).add(outer));
console.log((new Evaluated()).read("this.#kept"));
```

## prints {"mode":"minify"}: code

```
class First{#value=1;#other=2;sum(){return this.#value+this.#other}}class Second{#different=3;read(){return this.#different}nested(){return class{#inner=4;add(second){return second.#different+this.#inner}}}}class Third{#inner=5;read(){return this.#inner}}class Outer{#same=6;make(){const read=outer=>outer.#same;return class{#same=7;add(outer){return read(outer)*10+this.#same}}}}class Evaluated{#kept=8;read(code){return eval(code)}}const second=new Second;const outer=new Outer;console.log((new First).sum(),second.read(),(new Third).read());console.log((new(second.nested())).add(second));console.log((new(outer.make())).add(outer));console.log((new Evaluated).read("this.#kept"));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
class First{#e=1;#r=2;sum(){return this.#e+this.#r}}class Second{#e=3;read(){return this.#e}nested(){return class{#r=4;add(e){return e.#e+this.#r}}}}class Third{#r=5;read(){return this.#r}}class Outer{#e=6;make(){let e=e=>e.#e;return class{#e=7;add(r){return e(r)*10+this.#e}}}}class Evaluated{#kept=8;read(code){return eval(code)}}const second=new Second,outer=new Outer;console.log((new First).sum(),second.read(),(new Third).read()),console.log((new(second.nested())).add(second)),console.log((new(outer.make())).add(outer)),console.log((new Evaluated).read("this.#kept"));
```

## prints {"mode":"minify","compress":false,"mangle":true}: code

```
class First{#e=1;#r=2;sum(){return this.#e+this.#r}}class Second{#e=3;read(){return this.#e}nested(){return class{#r=4;add(e){return e.#e+this.#r}}}}class Third{#r=5;read(){return this.#r}}class Outer{#e=6;make(){const e=e=>e.#e;return class{#e=7;add(r){return e(r)*10+this.#e}}}}class Evaluated{#kept=8;read(code){return eval(code)}}const second=new Second;const outer=new Outer;console.log((new First).sum(),second.read(),(new Third).read());console.log((new(second.nested())).add(second));console.log((new(outer.make())).add(outer));console.log((new Evaluated).read("this.#kept"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
class First{#value=1;#other=2;sum(){return this.#value+this.#other}}class Second{#different=3;read(){return this.#different}nested(){return class{#inner=4;add(second){return second.#different+this.#inner}}}}class Third{#inner=5;read(){return this.#inner}}class Outer{#same=6;make(){let read=outer=>outer.#same;return class{#same=7;add(outer){return read(outer)*10+this.#same}}}}class Evaluated{#kept=8;read(code){return eval(code)}}const second=new Second,outer=new Outer;console.log((new First).sum(),second.read(),(new Third).read()),console.log((new(second.nested())).add(second)),console.log((new(outer.make())).add(outer)),console.log((new Evaluated).read("this.#kept"));
```

## prints {"mode":"minify","ecma":2022,"compress":{},"mangle":true}: code

```
class First{#e=1;#s=2;sum(){return this.#e+this.#s}}class Second{#e=3;read(){return this.#e}nested(){return class{#s=4;add(e){return e.#e+this.#s}}}}class Third{#s=5;read(){return this.#s}}class Outer{#e=6;make(){let e=e=>e.#e;return class{#e=7;add(s){return e(s)*10+this.#e}}}}class Evaluated{#kept=8;read(code){return eval(code)}}const second=new Second,outer=new Outer;console.log((new First).sum(),second.read(),(new Third).read()),console.log((new(second.nested())).add(second)),console.log((new(outer.make())).add(outer)),console.log((new Evaluated).read(`this.#kept`));
```

## prints {"mode":"copy"}: code

```
class First {
	#value = 1;
	#other = 2;
	sum() {
		return this.#value + this.#other;
	}
}
class Second {
	#different = 3;
	read() {
		return this.#different;
	}
	// A nested class reads both, which keep apart.
	nested() {
		return class {
			#inner = 4;
			add(second) {
				return second.#different + this.#inner;
			}
		};
	}
}
class Third {
	#inner = 5;
	read() {
		return this.#inner;
	}
}
// The function reads the outer `#same`, which the class calling it hides.
class Outer {
	#same = 6;
	make() {
		const read = outer => outer.#same;
		return class {
			#same = 7;
			add(outer) {
				return read(outer) * 10 + this.#same;
			}
		};
	}
}
class Evaluated {
	#kept = 8;
	read(code) {
		return eval(code);
	}
}

const second = new Second();
const outer = new Outer();
console.log(new First().sum(), second.read(), new Third().read());
console.log(new (second.nested())().add(second));
console.log(new (outer.make())().add(outer));
console.log(new Evaluated().read("this.#kept"));

```
