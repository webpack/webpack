## tokenizes: tokens

```
class[0,5] name[6,10] {[11,12] }[12,13] function[14,22] name[23,37] ([37,38] )[38,39] {[40,41] this[43,47] .[47,48] name[48,53] =[54,55] ([56,57] ([57,58] )[58,59] =>[60,62] name[63,72] .[72,73] name[73,79] )[79,80] ([80,81] )[81,82] ;[82,83] }[84,85] class[86,91] name[92,99] extends[100,107] name[108,112] {[113,114] name[116,127] ([127,128] )[128,129] {[130,131] ([134,135] ([135,136] )[136,137] =>[138,140] super[141,146] ([146,147] )[147,148] )[148,149] ([149,150] )[150,151] ;[151,152] }[154,155] }[156,157] function[158,166] name[167,175] ([175,176] )[176,177] {[178,179] return[181,187] ([188,189] ([189,190] )[190,191] =>[192,194] this[195,199] .[199,200] name[200,205] )[205,206] ([206,207] )[207,208] ;[208,209] }[210,211] function[212,220] name[221,231] ([231,232] )[232,233] {[234,235] return[237,243] ([244,245] ([245,246] )[246,247] =>[248,250] this[251,255] .[255,256] name[256,262] )[262,263] ([263,264] )[264,265] ([265,266] )[266,267] ;[267,268] }[269,270] function[271,279] name[280,290] ([290,291] )[291,292] {[293,294] return[296,302] ([303,304] ([304,305] )[305,306] =>[307,309] name[310,314] ([314,315] string[315,326|316,325]="var local" )[326,327] )[327,328] ([328,329] )[329,330] ;[330,331] }[332,333] function[334,342] name[343,353] ([353,354] )[354,355] {[356,357] return[359,365] ([366,367] name[367,372] ([373,374] )[374,375] =>[376,378] name[379,388] )[388,389] ([389,390] )[390,391] ;[391,392] }[393,394] function[395,403] name[404,417] ([417,418] )[418,419] {[420,421] return[423,429] ([430,431] ([431,432] name[432,441] )[441,442] =>[443,445] name[446,455] )[455,456] ([456,457] num[457,458] )[458,459] ;[459,460] }[461,462] const[463,468] name[469,475] =[476,477] {[478,479] name[481,486] :[486,487] num[488,489] ,[489,490] name[492,498] ([498,499] )[499,500] {[501,502] return[505,511] this[512,516] ==/!=/===/!==[517,520] name[521,527] ;[527,528] }[530,531] }[532,533] ;[533,534] name[535,542] .[542,543] name[543,546] ([546,547] new[549,552] name[553,567] ([567,568] num[568,569] ,[569,570] num[571,572] )[572,573] .[573,574] name[574,579] ,[579,580] new[582,585] name[586,593] ([593,594] )[594,595] instanceof[596,606] name[607,611] ,[611,612] name[614,622] .[622,623] name[623,627] ([627,628] name[628,634] )[634,635] ,[635,636] name[638,648] .[648,649] name[649,653] ([653,654] name[654,660] )[660,661] ,[661,662] typeof[664,670] name[671,681] ([681,682] )[682,683] ,[683,684] name[686,696] ([696,697] num[697,698] )[698,699] instanceof[700,710] name[711,718] ,[718,719] name[721,734] ([734,735] )[735,736] )[737,738] ;[738,739] end=740
```

## parses: tree

```
Program[0,740] sourceType="script"
  body[0]: ClassDeclaration[0,13]
    id: Identifier[6,10] name="Base"
    body: ClassBody[11,13]
  body[1]: FunctionDeclaration[14,85]
    id: Identifier[23,37] name="countArguments"
    body: BlockStatement[40,85]
      body: ExpressionStatement[43,83]
        expression: AssignmentExpression[43,82] operator="="
          left: MemberExpression[43,53]
            object: ThisExpression[43,47]
            property: Identifier[48,53] name="count"
          right: CallExpression[56,82]
            callee: ArrowFunctionExpression[57,79] expression
              body: MemberExpression[63,79]
                object: Identifier[63,72] name="arguments"
                property: Identifier[73,79] name="length"
  body[2]: ClassDeclaration[86,157]
    id: Identifier[92,99] name="Derived"
    superClass: Identifier[108,112] name="Base"
    body: ClassBody[113,157]
      body: MethodDefinition[116,155] kind="constructor"
        key: Identifier[116,127] name="constructor"
        value: FunctionExpression[127,155]
          body: BlockStatement[130,155]
            body: ExpressionStatement[134,152]
              expression: CallExpression[134,151]
                callee: ArrowFunctionExpression[135,148] expression
                  body: CallExpression[141,148]
                    callee: Super[141,146]
  body[3]: FunctionDeclaration[158,211]
    id: Identifier[167,175] name="readThis"
    body: BlockStatement[178,211]
      body: ReturnStatement[181,209]
        argument: CallExpression[188,208]
          callee: ArrowFunctionExpression[189,205] expression
            body: MemberExpression[195,205]
              object: ThisExpression[195,199]
              property: Identifier[200,205] name="value"
  body[4]: FunctionDeclaration[212,270]
    id: Identifier[221,231] name="callResult"
    body: BlockStatement[234,270]
      body: ReturnStatement[237,268]
        argument: CallExpression[244,267]
          callee: CallExpression[244,265]
            callee: ArrowFunctionExpression[245,262] expression
              body: MemberExpression[251,262]
                object: ThisExpression[251,255]
                property: Identifier[256,262] name="method"
  body[5]: FunctionDeclaration[271,333]
    id: Identifier[280,290] name="directEval"
    body: BlockStatement[293,333]
      body: ReturnStatement[296,331]
        argument: CallExpression[303,330]
          callee: ArrowFunctionExpression[304,327] expression
            body: CallExpression[310,327]
              callee: Identifier[310,314] name="eval"
              arguments: Literal[315,326] value="var local" raw="\"var local\""
  body[6]: FunctionDeclaration[334,394]
    id: Identifier[343,353] name="asyncArrow"
    body: BlockStatement[356,394]
      body: ReturnStatement[359,392]
        argument: CallExpression[366,391]
          callee: ArrowFunctionExpression[367,388] expression async
            body: Identifier[379,388] name="arguments"
  body[7]: FunctionDeclaration[395,462]
    id: Identifier[404,417] name="withParameter"
    body: BlockStatement[420,462]
      body: ReturnStatement[423,460]
        argument: CallExpression[430,459]
          callee: ArrowFunctionExpression[431,455] expression
            params: Identifier[432,441] name="arguments"
            body: Identifier[446,455] name="arguments"
          arguments: Literal[457,458] value=1 raw="1"
  body[8]: VariableDeclaration[463,534] kind="const"
    declarations: VariableDeclarator[469,533]
      id: Identifier[469,475] name="object"
      init: ObjectExpression[478,533]
        properties[0]: Property[481,489] kind="init"
          key: Identifier[481,486] name="value"
          value: Literal[488,489] value=1 raw="1"
        properties[1]: Property[492,531] method kind="init"
          key: Identifier[492,498] name="method"
          value: FunctionExpression[498,531]
            body: BlockStatement[501,531]
              body: ReturnStatement[505,528]
                argument: BinaryExpression[512,527] operator="==="
                  left: ThisExpression[512,516]
                  right: Identifier[521,527] name="object"
  body[9]: ExpressionStatement[535,739]
    expression: CallExpression[535,738]
      callee: MemberExpression[535,546]
        object: Identifier[535,542] name="console"
        property: Identifier[543,546] name="log"
      arguments[0]: MemberExpression[549,579]
        object: NewExpression[549,573]
          callee: Identifier[553,567] name="countArguments"
          arguments[0]: Literal[568,569] value=1 raw="1"
          arguments[1]: Literal[571,572] value=2 raw="2"
        property: Identifier[574,579] name="count"
      arguments[1]: BinaryExpression[582,611] operator="instanceof"
        left: NewExpression[582,595]
          callee: Identifier[586,593] name="Derived"
        right: Identifier[607,611] name="Base"
      arguments[2]: CallExpression[614,635]
        callee: MemberExpression[614,627]
          object: Identifier[614,622] name="readThis"
          property: Identifier[623,627] name="call"
        arguments: Identifier[628,634] name="object"
      arguments[3]: CallExpression[638,661]
        callee: MemberExpression[638,653]
          object: Identifier[638,648] name="callResult"
          property: Identifier[649,653] name="call"
        arguments: Identifier[654,660] name="object"
      arguments[4]: UnaryExpression[664,683] prefix operator="typeof"
        argument: CallExpression[671,683]
          callee: Identifier[671,681] name="directEval"
      arguments[5]: BinaryExpression[686,718] operator="instanceof"
        left: CallExpression[686,699]
          callee: Identifier[686,696] name="asyncArrow"
          arguments: Literal[697,698] value=1 raw="1"
        right: Identifier[711,718] name="Promise"
      arguments[6]: CallExpression[721,736]
        callee: Identifier[721,734] name="withParameter"
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (23:10)
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
class Base{}function countArguments(){this.count=arguments.length}class Derived extends Base{constructor(){super()}}function readThis(){return this.value}function callResult(){return(0,this.method)()}function directEval(){return(()=>eval("var local"))()}function asyncArrow(){return(async()=>arguments)()}function withParameter(){return(()=>1)()}const object={value:1,method(){return this===object}};console.log(new countArguments(1,2).count,new Derived instanceof Base,readThis.call(object),callResult.call(object),typeof directEval(),asyncArrow(1)instanceof Promise,withParameter());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
class Base{}function countArguments(){this.count=arguments.length}class Derived extends Base{constructor(){super()}}function readThis(){return this.value}function callResult(){return(0,this.method)()}function directEval(){return(()=>eval("var local"))()}function asyncArrow(){return(async()=>arguments)()}function withParameter(){return(()=>1)()}const object={value:1,method(){return this===object}};console.log(new countArguments(1,2).count,new Derived instanceof Base,readThis.call(object),callResult.call(object),typeof directEval(),asyncArrow(1)instanceof Promise,withParameter());
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
class Base{}function countArguments(){this.count=(()=>arguments.length)()}class Derived extends Base{constructor(){(()=>super())()}}function readThis(){return(()=>this.value)()}function callResult(){return(()=>this.method)()()}function directEval(){return(()=>eval("var local"))()}function asyncArrow(){return(async()=>arguments)()}function withParameter(){return(()=>1)()}const object={value:1,method(){return this===object}};console.log(new countArguments(1,2).count,new Derived instanceof Base,readThis.call(object),callResult.call(object),typeof directEval(),asyncArrow(1)instanceof Promise,withParameter());
```
