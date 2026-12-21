## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! import[20,26] name[27,30] ,[30,31] {[32,33] name[34,35] name[36,38] name[39,40] }[41,42] name[43,47] string[48,51|49,50]="m" ;[51,52] import[53,59] *[60,61] name[62,64] name[65,67] name[68,72] string[73,76|74,75]="n" ;[76,77] export[78,84] const[85,90] name[91,97] =[98,99] num[100,102] ;[102,103] export[104,110] default[111,118] class[119,124] name[125,131] extends[132,139] name[140,142] .[142,143] name[143,147] {[148,149] name[151,157] privateId[158,164|159,164]="count" =[165,166] num[167,168] ;[168,169] privateId[170,176|171,176]="label" ;[176,177] name[178,184] {[185,186] name[187,193] .[193,194] privateId[194,200|195,200]="count" =[201,202] num[203,204] ;[204,205] }[206,207] name[209,220] ([220,221] )[221,222] {[223,224] super[225,230] ([230,231] )[231,232] ;[232,233] this[234,238] .[238,239] privateId[239,245|240,245]="label" =[246,247] `[248,249] template[249,250] ${[250,252] name[252,258] .[258,259] privateId[259,265|260,265]="count" ++/--[265,267] }[267,268] template[268,268] `[268,269] ;[269,270] }[271,272] name[274,277] name[278,283] ([283,284] )[284,285] {[286,287] return[288,294] this[295,299] .[299,300] privateId[300,306|301,306]="label" ;[306,307] }[308,309] name[310,315] *[316,317] name[317,321] ([321,322] [[322,323] name[323,324] =[325,326] num[327,328] ,[328,329] ...[330,333] name[333,337] ][337,338] =[339,340] [[341,342] ][342,343] )[343,344] {[345,346] name[349,352] :[352,353] for[354,357] ([358,359] const[359,364] name[365,369] name[370,372] name[373,377] )[377,378] {[379,380] if[381,383] ([384,385] name[385,389] ??[390,392] name[393,394] )[394,395] {[396,397] name[398,403] ([404,405] name[405,410] name[411,415] )[415,416] **[417,419] num[420,421] ;[421,422] continue[423,431] name[432,435] ;[435,436] }[437,438] }[439,440] }[442,443] }[444,445] export[446,452] {[453,454] name[455,461] name[462,464] string[465,477|466,476]="the answer" }[478,479] ;[480,481] name[482,487] function[488,496] name[497,501] ([501,502] )[502,503] {[504,505] const[506,511] name[512,515] =[516,517] name[518,523] name[524,526] .[526,527] name[527,531] ?.[531,533] ([533,534] )[534,535] ;[535,536] do[537,539] name[540,544] ([544,545] name[545,548] )[548,549] ;[549,550] while[551,556] ([557,558] false[558,563] )[563,564] ;[564,565] }[566,567] name[568,571] {[572,573] name[574,575] ,[575,576] name[577,578] :[578,579] [[580,581] name[581,582] =[583,584] regexp[585,593|586,590|591,593]=/re?g/gu ][593,594] =[595,596] [[597,598] ][598,599] }[600,601] =[602,603] name[604,606] ,[606,607] name[608,609] =[610,611] num[612,617]=5 +/-[618,619] num[620,626]=1000n ;[626,627] debugger[628,636] ;[636,637] name[638,643] name[644,646] .[646,647] name[647,652] ;[652,653] end=653
```

## parses: tree

```
Program[0,653] sourceType="module"
  body[0]: ImportDeclaration[20,52]
    specifiers[0]: ImportDefaultSpecifier[27,30]
      local: Identifier[27,30] name="def"
    specifiers[1]: ImportSpecifier[34,40]
      imported: Identifier[34,35] name="a"
      local: Identifier[39,40] name="b"
    source: Literal[48,51] value="m" raw="'m'"
  body[1]: ImportDeclaration[53,77]
    specifiers: ImportNamespaceSpecifier[60,67]
      local: Identifier[65,67] name="ns"
    source: Literal[73,76] value="n" raw="'n'"
  body[2]: ExportNamedDeclaration[78,103]
    declaration: VariableDeclaration[85,103] kind="const"
      declarations: VariableDeclarator[91,102]
        id: Identifier[91,97] name="answer"
        init: Literal[100,102] value=42 raw="42"
  body[3]: ExportDefaultDeclaration[104,445]
    declaration: ClassDeclaration[119,445]
      id: Identifier[125,131] name="Widget"
      superClass: MemberExpression[140,147]
        object: Identifier[140,142] name="ns"
        property: Identifier[143,147] name="Base"
      body: ClassBody[148,445]
        body[0]: PropertyDefinition[151,169] static
          key: PrivateIdentifier[158,164] name="count"
          value: Literal[167,168] value=0 raw="0"
        body[1]: PropertyDefinition[170,177]
          key: PrivateIdentifier[170,176] name="label"
        body[2]: StaticBlock[178,207]
          body: ExpressionStatement[187,205]
            expression: AssignmentExpression[187,204] operator="="
              left: MemberExpression[187,200]
                object: Identifier[187,193] name="Widget"
                property: PrivateIdentifier[194,200] name="count"
              right: Literal[203,204] value=0 raw="0"
        body[3]: MethodDefinition[209,272] kind="constructor"
          key: Identifier[209,220] name="constructor"
          value: FunctionExpression[220,272]
            body: BlockStatement[223,272]
              body[0]: ExpressionStatement[225,233]
                expression: CallExpression[225,232]
                  callee: Super[225,230]
              body[1]: ExpressionStatement[234,270]
                expression: AssignmentExpression[234,269] operator="="
                  left: MemberExpression[234,245]
                    object: ThisExpression[234,238]
                    property: PrivateIdentifier[239,245] name="label"
                  right: TemplateLiteral[248,269]
                    quasis[0]: TemplateElement[249,250] value={"raw":"w","cooked":"w"}
                    quasis[1]: TemplateElement[268,268] value={"raw":"","cooked":""} tail
                    expressions: UpdateExpression[252,267] operator="++"
                      argument: MemberExpression[252,265]
                        object: Identifier[252,258] name="Widget"
                        property: PrivateIdentifier[259,265] name="count"
        body[4]: MethodDefinition[274,309] kind="get"
          key: Identifier[278,283] name="label"
          value: FunctionExpression[283,309]
            body: BlockStatement[286,309]
              body: ReturnStatement[288,307]
                argument: MemberExpression[295,306]
                  object: ThisExpression[295,299]
                  property: PrivateIdentifier[300,306] name="label"
        body[5]: MethodDefinition[310,443] kind="method"
          key: Identifier[317,321] name="walk"
          value: FunctionExpression[321,443] generator async
            params: AssignmentPattern[322,343]
              left: ArrayPattern[322,338]
                elements[0]: AssignmentPattern[323,328]
                  left: Identifier[323,324] name="x"
                  right: Literal[327,328] value=1 raw="1"
                elements[1]: RestElement[330,337]
                  argument: Identifier[333,337] name="rest"
              right: ArrayExpression[341,343]
            body: BlockStatement[345,443]
              body: LabeledStatement[349,440]
                label: Identifier[349,352] name="lab"
                body: ForOfStatement[354,440]
                  left: VariableDeclaration[359,369] kind="const"
                    declarations: VariableDeclarator[365,369]
                      id: Identifier[365,369] name="item"
                  right: Identifier[373,377] name="rest"
                  body: BlockStatement[379,440]
                    body: IfStatement[381,438]
                      test: LogicalExpression[385,394] operator="??"
                        left: Identifier[385,389] name="item"
                        right: Identifier[393,394] name="x"
                      consequent: BlockStatement[396,438]
                        body[0]: ExpressionStatement[398,422]
                          expression: YieldExpression[398,421]
                            argument: BinaryExpression[404,421] operator="**"
                              left: AwaitExpression[405,415]
                                argument: Identifier[411,415] name="item"
                              right: Literal[420,421] value=2 raw="2"
                        body[1]: ContinueStatement[423,436]
                          label: Identifier[432,435] name="lab"
  body[4]: ExportNamedDeclaration[446,481]
    specifiers: ExportSpecifier[455,477]
      local: Identifier[455,461] name="answer"
      exported: Literal[465,477] value="the answer" raw="'the answer'"
  body[5]: FunctionDeclaration[482,567] async
    id: Identifier[497,501] name="main"
    body: BlockStatement[504,567]
      body[0]: VariableDeclaration[506,536] kind="const"
        declarations: VariableDeclarator[512,535]
          id: Identifier[512,515] name="res"
          init: AwaitExpression[518,535]
            argument: ChainExpression[524,535]
              expression: CallExpression[524,535] optional
                callee: MemberExpression[524,531]
                  object: Identifier[524,526] name="ns"
                  property: Identifier[527,531] name="open"
      body[1]: DoWhileStatement[537,565]
        body: ExpressionStatement[540,550]
          expression: CallExpression[540,549]
            callee: Identifier[540,544] name="main"
            arguments: Identifier[545,548] name="res"
        test: Literal[558,563] value=false raw="false"
  body[6]: VariableDeclaration[568,627] kind="let"
    declarations[0]: VariableDeclarator[572,606]
      id: ObjectPattern[572,601]
        properties[0]: Property[574,575] shorthand kind="init"
          key: Identifier[574,575] name="p"
          value: Identifier[574,575] name="p"
        properties[1]: Property[577,599] kind="init"
          key: Identifier[577,578] name="q"
          value: AssignmentPattern[580,599]
            left: ArrayPattern[580,594]
              elements: AssignmentPattern[581,593]
                left: Identifier[581,582] name="r"
                right: Literal[585,593] raw="/re?g/gu"
            right: ArrayExpression[597,599]
      init: Identifier[604,606] name="ns"
    declarations[1]: VariableDeclarator[608,626]
      id: Identifier[608,609] name="s"
      init: BinaryExpression[612,626] operator="+"
        left: Literal[612,617] value=5 raw="0b101"
        right: Literal[620,626] value=1000n raw="1_000n"
  body[7]: DebuggerStatement[628,637]
  body[8]: ExpressionStatement[638,653]
    expression: AwaitExpression[638,652]
      argument: MemberExpression[644,652]
        object: Identifier[644,646] name="ns"
        property: Identifier[647,652] name="ready"
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env node
import def, { a as b } from "m";
import * as ns from "n";
export const answer = 42;
export default class Widget extends ns.Base {
  static #count=0;
  #label;
  static {
    Widget.#count = 0;
  }
  constructor() {
    super();
    this.#label = `w${Widget.#count++}`;
  }
  get label() {
    return this.#label;
  }
  async* walk([x = 1, ...rest] = []) {
    lab: for (const item of rest) {
      if (item ?? x) {
        yield (await item) ** 2;
        continue lab;
      }
    }
  }
}
export { answer as "the answer" };
async function main() {
  const res = await (ns.open?.());
  do {
    main(res);
  } while (false);
}
let { p, q: [r = /re?g/gu] = [] } = ns, s = 5 + 1000n;
debugger;
await ns.ready;
```

## prints {"mode":"minify"}: code

```
#!/usr/bin/env node
import def,{a as b}from"m";import*as ns from"n";export const answer=42;export default class Widget extends ns.Base{static#count=0;#label;static{Widget.#count=0}constructor(){super();this.#label=`w${Widget.#count++}`}get label(){return this.#label}async*walk([x=1,...rest]=[]){lab:for(const item of rest){if(item??x){yield(await item)**2;continue lab}}}}export{answer as"the answer"};async function main(){const res=await(ns.open?.());do{main(res)}while(false)}let{p,q:[r=/re?g/gu]=[]}=ns,s=5+1000n;debugger;await ns.ready;
```

## prints {"mode":"copy"}: code

```
#!/usr/bin/env node
import def, { a as b } from 'm'; import * as ns from 'n';
export const answer = 42; export default class Widget extends ns.Base {
	static #count = 0; #label; static { Widget.#count = 0; }
	constructor() { super(); this.#label = `w${Widget.#count++}`; }
	get label() { return this.#label; } async *walk([x = 1, ...rest] = []) {
		lab: for (const item of rest) { if (item ?? x) { yield (await item) ** 2; continue lab; } }
	}
}
export { answer as 'the answer' } ;
async function main() { const res = await ns.open?.(); do main(res); while (false); }
let { p, q: [r = /re?g/gu] = [] } = ns, s = 0b101 + 1_000n;
debugger;
await ns.ready;
```

## prints {"mode":"minify","compress":{},"mangle":true,"sourceType":"module","module":true}: code

```
#!/usr/bin/env node
import"m";import*as t from"n";export const answer=42;export default class s extends t.Base{static#e=0;#t;static{s.#e=0}constructor(){super(),this.#t=`w${s.#e++}`}get label(){return this.#t}async*walk([e=1,...t]=[]){for(let s of t)if(s??e)yield(await s)**2}}export{answer as"the answer"};let{p:n,q:[r=/re?g/gu]=[]}=t;5+1000n,await t.ready;
```
