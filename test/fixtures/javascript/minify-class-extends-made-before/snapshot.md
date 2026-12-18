## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] comment[14,72|16,72|14,16]// const[73,78] name[79,83] =[84,85] class[86,91] {[92,93] name[95,99] ([99,100] )[100,101] {[102,103] return[106,112] string[113,119|114,118]="made" ;[119,120] }[122,123] }[124,125] ;[125,126] class[127,132] name[133,141] extends[142,149] name[150,154] {[155,156] }[156,157] name[158,161] .[161,162] name[162,166] ([166,167] new[167,170] name[171,179] ([179,180] )[180,181] .[181,182] name[182,186] ([186,187] )[187,188] )[188,189] ;[189,190] comment[191,253|193,253|191,193]// var[254,257] name[258,263] =[264,265] class[266,271] {[272,273] name[276,280] ([280,281] )[281,282] {[283,284] return[288,294] string[295,302|296,301]="first" ;[302,303] }[306,307] }[309,310] ,[310,311] name[313,319] =[320,321] class[322,327] extends[328,335] name[336,341] {[342,343] }[343,344] ;[344,345] name[346,349] .[349,350] name[350,354] ([354,355] new[355,358] name[359,365] ([365,366] )[366,367] .[367,368] name[368,372] ([372,373] )[373,374] )[374,375] ;[375,376] comment[377,450|379,450|377,379]// var[451,454] name[455,460] =[461,462] num[463,464] ,[464,465] name[467,472] =[473,474] num[475,476] ;[476,477] name[478,481] .[481,482] name[482,486] ([486,487] name[487,492] )[492,493] ;[493,494] comment[495,532|497,532|495,497]// export[533,539] class[540,545] name[546,554] {[555,556] name[558,562] ([562,563] )[563,564] {[565,566] return[569,575] string[576,586|577,585]="exported" ;[586,587] }[589,590] }[591,592] class[593,598] name[599,611] extends[612,619] name[620,628] {[629,630] }[630,631] name[632,635] .[635,636] name[636,640] ([640,641] new[641,644] name[645,657] ([657,658] )[658,659] .[659,660] name[660,664] ([664,665] )[665,666] )[666,667] ;[667,668] name[669,676] .[676,677] name[677,680] ([680,681] name[681,684] .[684,685] name[685,689] ([689,690] string[690,693|691,692]="," )[693,694] )[694,695] ;[695,696] end=697
```

## parses: tree

```
Program[0,697] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[73,126] kind="const"
    declarations: VariableDeclarator[79,125]
      id: Identifier[79,83] name="Made"
      init: ClassExpression[86,125]
        body: ClassBody[92,125]
          body: MethodDefinition[95,123] kind="method"
            key: Identifier[95,99] name="name"
            value: FunctionExpression[99,123]
              body: BlockStatement[102,123]
                body: ReturnStatement[106,120]
                  argument: Literal[113,119] value="made" raw="\"made\""
  body[2]: ClassDeclaration[127,157]
    id: Identifier[133,141] name="FromMade"
    superClass: Identifier[150,154] name="Made"
    body: ClassBody[155,157]
  body[3]: ExpressionStatement[158,190]
    expression: CallExpression[158,189]
      callee: MemberExpression[158,166]
        object: Identifier[158,161] name="log"
        property: Identifier[162,166] name="push"
      arguments: CallExpression[167,188]
        callee: MemberExpression[167,186]
          object: NewExpression[167,181]
            callee: Identifier[171,179] name="FromMade"
          property: Identifier[182,186] name="name"
  body[4]: VariableDeclaration[254,345] kind="var"
    declarations[0]: VariableDeclarator[258,310]
      id: Identifier[258,263] name="First"
      init: ClassExpression[266,310]
        body: ClassBody[272,310]
          body: MethodDefinition[276,307] kind="method"
            key: Identifier[276,280] name="name"
            value: FunctionExpression[280,307]
              body: BlockStatement[283,307]
                body: ReturnStatement[288,303]
                  argument: Literal[295,302] value="first" raw="\"first\""
    declarations[1]: VariableDeclarator[313,344]
      id: Identifier[313,319] name="Second"
      init: ClassExpression[322,344]
        superClass: Identifier[336,341] name="First"
        body: ClassBody[342,344]
  body[5]: ExpressionStatement[346,376]
    expression: CallExpression[346,375]
      callee: MemberExpression[346,354]
        object: Identifier[346,349] name="log"
        property: Identifier[350,354] name="push"
      arguments: CallExpression[355,374]
        callee: MemberExpression[355,372]
          object: NewExpression[355,367]
            callee: Identifier[359,365] name="Second"
          property: Identifier[368,372] name="name"
  body[6]: VariableDeclaration[451,477] kind="var"
    declarations[0]: VariableDeclarator[455,464]
      id: Identifier[455,460] name="twice"
      init: Literal[463,464] value=0 raw="0"
    declarations[1]: VariableDeclarator[467,476]
      id: Identifier[467,472] name="twice"
      init: Literal[475,476] value=1 raw="1"
  body[7]: ExpressionStatement[478,494]
    expression: CallExpression[478,493]
      callee: MemberExpression[478,486]
        object: Identifier[478,481] name="log"
        property: Identifier[482,486] name="push"
      arguments: Identifier[487,492] name="twice"
  body[8]: ExportNamedDeclaration[533,592]
    declaration: ClassDeclaration[540,592]
      id: Identifier[546,554] name="Exported"
      body: ClassBody[555,592]
        body: MethodDefinition[558,590] kind="method"
          key: Identifier[558,562] name="name"
          value: FunctionExpression[562,590]
            body: BlockStatement[565,590]
              body: ReturnStatement[569,587]
                argument: Literal[576,586] value="exported" raw="\"exported\""
  body[9]: ClassDeclaration[593,631]
    id: Identifier[599,611] name="FromExported"
    superClass: Identifier[620,628] name="Exported"
    body: ClassBody[629,631]
  body[10]: ExpressionStatement[632,668]
    expression: CallExpression[632,667]
      callee: MemberExpression[632,640]
        object: Identifier[632,635] name="log"
        property: Identifier[636,640] name="push"
      arguments: CallExpression[641,666]
        callee: MemberExpression[641,664]
          object: NewExpression[641,659]
            callee: Identifier[645,657] name="FromExported"
          property: Identifier[660,664] name="name"
  body[11]: ExpressionStatement[669,696]
    expression: CallExpression[669,695]
      callee: MemberExpression[669,680]
        object: Identifier[669,676] name="console"
        property: Identifier[677,680] name="log"
      arguments: CallExpression[681,694]
        callee: MemberExpression[681,689]
          object: Identifier[681,684] name="log"
          property: Identifier[685,689] name="join"
        arguments: Literal[690,693] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
const Made = class {
  name() {
    return "made";
  }
};
class FromMade extends Made {}
log.push((new FromMade()).name());
var First = class {
  name() {
    return "first";
  }
},
Second = class extends First {};
log.push((new Second()).name());
var twice = 0, twice = 1;
log.push(twice);
export class Exported {
  name() {
    return "exported";
  }
}
class FromExported extends Exported {}
log.push((new FromExported()).name());
console.log(log.join(","));
```

## prints {"mode":"minify"}: code

```
var log=[];const Made=class{name(){return"made"}};class FromMade extends Made{}log.push((new FromMade).name());var First=class{name(){return"first"}},Second=class extends First{};log.push((new Second).name());var twice=0,twice=1;log.push(twice);export class Exported{name(){return"exported"}}class FromExported extends Exported{}log.push((new FromExported).name());console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
var log=[];let Made=class{name(){return"made"}};class FromMade extends Made{}log.push((new FromMade).name());var First=class{name(){return"first"}},Second=class extends First{};log.push((new Second).name()),log.push(1);export class Exported{name(){return"exported"}}class FromExported extends Exported{}log.push((new FromExported).name()),console.log(log.join(","));
```

## prints {"mode":"copy"}: code

```
var log = [];
// A class a `const` makes, extended by a later statement.
const Made = class {
	name() {
		return "made";
	}
};
class FromMade extends Made {}
log.push(new FromMade().name());
// Made and extended in one statement, by a declarator before.
var First = class {
		name() {
			return "first";
		}
	},
	Second = class extends First {};
log.push(new Second().name());
// A name a statement declares twice, read by its first declarator alone.
var twice = 0,
	twice = 1;
log.push(twice);
// A class exported where it is made.
export class Exported {
	name() {
		return "exported";
	}
}
class FromExported extends Exported {}
log.push(new FromExported().name());
console.log(log.join(","));

```
