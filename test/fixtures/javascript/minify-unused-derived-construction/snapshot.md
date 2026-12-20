## tokenizes: tokens

```
class[0,5] name[6,10] {[11,12] name[14,25] ([25,26] )[26,27] {[28,29] }[29,30] }[31,32] class[33,38] name[39,46] extends[47,54] name[55,59] {[60,61] }[61,62] const[63,68] name[69,73] =[74,75] name[76,81] =>[82,84] ([85,86] )[86,87] =>[88,90] name[91,96] ;[96,97] name[98,102] ([102,103] new[103,106] name[107,114] ([114,115] )[115,116] )[116,117] ;[117,118] class[120,125] name[126,134] {[135,136] }[136,137] class[138,143] name[144,149] extends[150,157] name[158,166] {[167,168] }[168,169] new[170,173] name[174,179] ([179,180] )[180,181] ;[181,182] class[184,189] name[190,196] {[197,198] name[200,211] ([211,212] )[212,213] {[214,215] name[218,225] .[225,226] name[226,229] ([229,230] string[230,243|231,242]="constructed" )[243,244] ;[244,245] }[247,248] }[249,250] class[251,256] name[257,267] extends[268,275] name[276,282] {[283,284] }[284,285] new[286,289] name[290,300] ([300,301] )[301,302] ;[302,303] class[305,310] name[311,318] extends[319,326] name[327,331] {[332,333] }[333,334] name[335,341] .[341,342] name[342,356] ([356,357] name[357,364] ,[364,365] name[366,372] )[372,373] ;[373,374] new[375,378] name[379,386] ([386,387] )[387,388] ;[388,389] try[391,394] {[395,396] class[398,403] name[404,411] extends[412,419] ([420,421] ([421,422] )[422,423] =>[424,426] {[427,428] }[428,429] )[429,430] {[431,432] }[432,433] new[435,438] name[439,446] ([446,447] )[447,448] ;[448,449] }[450,451] catch[452,457] ([458,459] name[459,464] )[464,465] {[466,467] name[469,476] .[476,477] name[477,480] ([480,481] name[481,486] .[486,487] name[487,491] )[491,492] ;[492,493] }[494,495] class[497,502] name[503,512] {[513,514] comment[516,553|518,551|516,518]/* }[554,555] new[556,559] name[560,569] ([569,570] )[570,571] ;[571,572] class[574,579] name[580,586] extends[587,594] name[595,599] {[600,601] }[601,602] class[603,608] name[609,613] extends[614,621] name[622,628] {[629,630] }[630,631] new[632,635] name[636,640] ([640,641] )[641,642] ;[642,643] end=644
```

## parses: tree

```
Program[0,644] sourceType="module"
  body[0]: ClassDeclaration[0,32]
    id: Identifier[6,10] name="Base"
    body: ClassBody[11,32]
      body: MethodDefinition[14,30] kind="constructor"
        key: Identifier[14,25] name="constructor"
        value: FunctionExpression[25,30]
          body: BlockStatement[28,30]
  body[1]: ClassDeclaration[33,62]
    id: Identifier[39,46] name="Derived"
    superClass: Identifier[55,59] name="Base"
    body: ClassBody[60,62]
  body[2]: VariableDeclaration[63,97] kind="const"
    declarations: VariableDeclarator[69,96]
      id: Identifier[69,73] name="make"
      init: ArrowFunctionExpression[76,96] expression
        params: Identifier[76,81] name="value"
        body: ArrowFunctionExpression[85,96] expression
          body: Identifier[91,96] name="value"
  body[3]: ExpressionStatement[98,118]
    expression: CallExpression[98,117]
      callee: Identifier[98,102] name="make"
      arguments: NewExpression[103,116]
        callee: Identifier[107,114] name="Derived"
  body[4]: ClassDeclaration[120,137]
    id: Identifier[126,134] name="Implicit"
    body: ClassBody[135,137]
  body[5]: ClassDeclaration[138,169]
    id: Identifier[144,149] name="Empty"
    superClass: Identifier[158,166] name="Implicit"
    body: ClassBody[167,169]
  body[6]: ExpressionStatement[170,182]
    expression: NewExpression[170,181]
      callee: Identifier[174,179] name="Empty"
  body[7]: ClassDeclaration[184,250]
    id: Identifier[190,196] name="Effect"
    body: ClassBody[197,250]
      body: MethodDefinition[200,248] kind="constructor"
        key: Identifier[200,211] name="constructor"
        value: FunctionExpression[211,248]
          body: BlockStatement[214,248]
            body: ExpressionStatement[218,245]
              expression: CallExpression[218,244]
                callee: MemberExpression[218,229]
                  object: Identifier[218,225] name="console"
                  property: Identifier[226,229] name="log"
                arguments: Literal[230,243] value="constructed" raw="\"constructed\""
  body[8]: ClassDeclaration[251,285]
    id: Identifier[257,267] name="WithEffect"
    superClass: Identifier[276,282] name="Effect"
    body: ClassBody[283,285]
  body[9]: ExpressionStatement[286,303]
    expression: NewExpression[286,302]
      callee: Identifier[290,300] name="WithEffect"
  body[10]: ClassDeclaration[305,334]
    id: Identifier[311,318] name="Changed"
    superClass: Identifier[327,331] name="Base"
    body: ClassBody[332,334]
  body[11]: ExpressionStatement[335,374]
    expression: CallExpression[335,373]
      callee: MemberExpression[335,356]
        object: Identifier[335,341] name="Object"
        property: Identifier[342,356] name="setPrototypeOf"
      arguments[0]: Identifier[357,364] name="Changed"
      arguments[1]: Identifier[366,372] name="Effect"
  body[12]: ExpressionStatement[375,389]
    expression: NewExpression[375,388]
      callee: Identifier[379,386] name="Changed"
  body[13]: TryStatement[391,495]
    block: BlockStatement[395,451]
      body[0]: ClassDeclaration[398,433]
        id: Identifier[404,411] name="Invalid"
        superClass: ArrowFunctionExpression[421,429]
          body: BlockStatement[427,429]
        body: ClassBody[431,433]
      body[1]: ExpressionStatement[435,449]
        expression: NewExpression[435,448]
          callee: Identifier[439,446] name="Invalid"
    handler: CatchClause[452,495]
      param: Identifier[459,464] name="error"
      body: BlockStatement[466,495]
        body: ExpressionStatement[469,493]
          expression: CallExpression[469,492]
            callee: MemberExpression[469,480]
              object: Identifier[469,476] name="console"
              property: Identifier[477,480] name="log"
            arguments: MemberExpression[481,491]
              object: Identifier[481,486] name="error"
              property: Identifier[487,491] name="name"
  body[14]: ClassDeclaration[497,555]
    id: Identifier[503,512] name="Commented"
    body: ClassBody[513,555]
  body[15]: ExpressionStatement[556,572]
    expression: NewExpression[556,571]
      callee: Identifier[560,569] name="Commented"
  body[16]: ClassDeclaration[574,602]
    id: Identifier[580,586] name="Middle"
    superClass: Identifier[595,599] name="Base"
    body: ClassBody[600,602]
  body[17]: ClassDeclaration[603,631]
    id: Identifier[609,613] name="Leaf"
    superClass: Identifier[622,628] name="Middle"
    body: ClassBody[629,631]
  body[18]: ExpressionStatement[632,643]
    expression: NewExpression[632,642]
      callee: Identifier[636,640] name="Leaf"
```

## prints {"mode":"beautify"}: code

```
class Base {
  constructor() {}
}
class Derived extends Base {}
const make = (value) => () => value;
make(new Derived());

class Implicit {}
class Empty extends Implicit {}
new Empty();

class Effect {
  constructor() {
    console.log("constructed");
  }
}
class WithEffect extends Effect {}
new WithEffect();

class Changed extends Base {}
Object.setPrototypeOf(Changed, Effect);
new Changed();

try {
  class Invalid extends(() => {}){}
  new Invalid();
} catch (error) {
  console.log(error.name);
}

class Commented {}
new Commented();

class Middle extends Base {}
class Leaf extends Middle {}
new Leaf();
```

## prints {"mode":"minify"}: code

```
class Base{constructor(){}}class Derived extends Base{}const make=value=>()=>value;make(new Derived);class Implicit{}class Empty extends Implicit{}new Empty;class Effect{constructor(){console.log("constructed")}}class WithEffect extends Effect{}new WithEffect;class Changed extends Base{}Object.setPrototypeOf(Changed,Effect);new Changed;try{class Invalid extends(()=>{}){}new Invalid}catch(error){console.log(error.name)}class Commented{}new Commented;class Middle extends Base{}class Leaf extends Middle{}new Leaf;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
class Base{}class Derived extends Base{}class Effect{constructor(){console.log("constructed")}}class WithEffect extends Effect{}new WithEffect;class Changed extends Base{}Object.setPrototypeOf(Changed,Effect),new Changed;try{class Invalid extends(()=>{}){}new Invalid}catch(error){console.log(error.name)}class Commented{
/*! a kept comment keeps the class */}new Commented;class Middle extends Base{}class Leaf extends Middle{}new Leaf;
```

## prints {"mode":"copy"}: code

```
class Base {
	constructor() {}
}
class Derived extends Base {}
const make = value => () => value;
make(new Derived());

class Implicit {}
class Empty extends Implicit {}
new Empty();

class Effect {
	constructor() {
		console.log("constructed");
	}
}
class WithEffect extends Effect {}
new WithEffect();

class Changed extends Base {}
Object.setPrototypeOf(Changed, Effect);
new Changed();

try {
	class Invalid extends (() => {}) {}
	new Invalid();
} catch (error) {
	console.log(error.name);
}

class Commented {
	/*! a kept comment keeps the class */
}
new Commented();

class Middle extends Base {}
class Leaf extends Middle {}
new Leaf();

```
