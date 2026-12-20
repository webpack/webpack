## tokenizes: tokens

```
class[0,5] name[6,10] {[11,12] name[14,25] ([25,26] name[26,32] )[32,33] {[34,35] return[36,42] name[43,49] ;[49,50] }[51,52] }[53,54] class[55,60] name[61,66] extends[67,74] name[75,79] {[80,81] privateId[83,86|84,86]="PI" =[87,88] num[89,91]=2n ;[91,92] privateId[94,96|95,96]="E" =[97,98] num[99,101]=3n ;[101,102] privateId[104,108|105,108]="pow" =[109,110] ([111,112] name[112,113] ,[113,114] name[115,116] )[116,117] =>[118,120] string[121,129|122,128]="custom" ;[129,130] name[132,138] name[139,148] ([148,149] )[149,150] {[151,152] return[153,159] name[160,164] .[164,165] name[165,168] ([168,169] name[169,173] .[173,174] privateId[174,177|175,177]="PI" ,[177,178] name[179,183] .[183,184] privateId[184,186|185,186]="E" )[186,187] ;[187,188] }[189,190] name[192,198] name[199,205] ([205,206] )[206,207] {[208,209] return[210,216] name[217,221] .[221,222] privateId[222,226|223,226]="pow" ([226,227] name[227,231] .[231,232] name[232,234] ,[234,235] name[236,240] .[240,241] name[241,242] )[242,243] ;[243,244] }[245,246] }[247,248] new[249,252] name[253,258] ([258,259] name[259,263] )[263,264] ;[264,265] try[266,269] {[270,271] name[272,279] .[279,280] name[280,283] ([283,284] name[284,289] .[289,290] name[290,299] ([299,300] )[300,301] )[301,302] ;[302,303] }[304,305] catch[306,311] ([312,313] name[313,318] )[318,319] {[320,321] name[322,329] .[329,330] name[330,333] ([333,334] name[334,339] .[339,340] name[340,344] )[344,345] ;[345,346] }[347,348] name[349,356] .[356,357] name[357,360] ([360,361] name[361,366] .[366,367] name[367,373] ([373,374] )[374,375] )[375,376] ;[376,377] end=378
```

## parses: tree

```
Program[0,378] sourceType="module"
  body[0]: ClassDeclaration[0,54]
    id: Identifier[6,10] name="Base"
    body: ClassBody[11,54]
      body: MethodDefinition[14,52] kind="constructor"
        key: Identifier[14,25] name="constructor"
        value: FunctionExpression[25,52]
          params: Identifier[26,32] name="object"
          body: BlockStatement[34,52]
            body: ReturnStatement[36,50]
              argument: Identifier[43,49] name="object"
  body[1]: ClassDeclaration[55,248]
    id: Identifier[61,66] name="Stamp"
    superClass: Identifier[75,79] name="Base"
    body: ClassBody[80,248]
      body[0]: PropertyDefinition[83,92]
        key: PrivateIdentifier[83,86] name="PI"
        value: Literal[89,91] value=2n raw="2n"
      body[1]: PropertyDefinition[94,102]
        key: PrivateIdentifier[94,96] name="E"
        value: Literal[99,101] value=3n raw="3n"
      body[2]: PropertyDefinition[104,130]
        key: PrivateIdentifier[104,108] name="pow"
        value: ArrowFunctionExpression[111,129] expression
          params[0]: Identifier[112,113] name="a"
          params[1]: Identifier[115,116] name="b"
          body: Literal[121,129] value="custom" raw="\"custom\""
      body[3]: MethodDefinition[132,190] static kind="method"
        key: Identifier[139,148] name="constants"
        value: FunctionExpression[148,190]
          body: BlockStatement[151,190]
            body: ReturnStatement[153,188]
              argument: CallExpression[160,187]
                callee: MemberExpression[160,168]
                  object: Identifier[160,164] name="Math"
                  property: Identifier[165,168] name="pow"
                arguments[0]: MemberExpression[169,177]
                  object: Identifier[169,173] name="Math"
                  property: PrivateIdentifier[174,177] name="PI"
                arguments[1]: MemberExpression[179,186]
                  object: Identifier[179,183] name="Math"
                  property: PrivateIdentifier[184,186] name="E"
      body[4]: MethodDefinition[192,246] static kind="method"
        key: Identifier[199,205] name="method"
        value: FunctionExpression[205,246]
          body: BlockStatement[208,246]
            body: ReturnStatement[210,244]
              argument: CallExpression[217,243]
                callee: MemberExpression[217,226]
                  object: Identifier[217,221] name="Math"
                  property: PrivateIdentifier[222,226] name="pow"
                arguments[0]: MemberExpression[227,234]
                  object: Identifier[227,231] name="Math"
                  property: Identifier[232,234] name="PI"
                arguments[1]: MemberExpression[236,242]
                  object: Identifier[236,240] name="Math"
                  property: Identifier[241,242] name="E"
  body[2]: ExpressionStatement[249,265]
    expression: NewExpression[249,264]
      callee: Identifier[253,258] name="Stamp"
      arguments: Identifier[259,263] name="Math"
  body[3]: TryStatement[266,348]
    block: BlockStatement[270,305]
      body: ExpressionStatement[272,303]
        expression: CallExpression[272,302]
          callee: MemberExpression[272,283]
            object: Identifier[272,279] name="console"
            property: Identifier[280,283] name="log"
          arguments: CallExpression[284,301]
            callee: MemberExpression[284,299]
              object: Identifier[284,289] name="Stamp"
              property: Identifier[290,299] name="constants"
    handler: CatchClause[306,348]
      param: Identifier[313,318] name="error"
      body: BlockStatement[320,348]
        body: ExpressionStatement[322,346]
          expression: CallExpression[322,345]
            callee: MemberExpression[322,333]
              object: Identifier[322,329] name="console"
              property: Identifier[330,333] name="log"
            arguments: MemberExpression[334,344]
              object: Identifier[334,339] name="error"
              property: Identifier[340,344] name="name"
  body[4]: ExpressionStatement[349,377]
    expression: CallExpression[349,376]
      callee: MemberExpression[349,360]
        object: Identifier[349,356] name="console"
        property: Identifier[357,360] name="log"
      arguments: CallExpression[361,375]
        callee: MemberExpression[361,373]
          object: Identifier[361,366] name="Stamp"
          property: Identifier[367,373] name="method"
```

## prints {"mode":"beautify"}: code

```
class Base {
  constructor(object) {
    return object;
  }
}
class Stamp extends Base {
  #PI=2n;
  #E=3n;
  #pow=(a, b) => "custom";
  static constants() {
    return Math.pow(Math.#PI, Math.#E);
  }
  static method() {
    return Math.#pow(Math.PI, Math.E);
  }
}
new Stamp(Math);
try {
  console.log(Stamp.constants());
} catch (error) {
  console.log(error.name);
}
console.log(Stamp.method());
```

## prints {"mode":"minify"}: code

```
class Base{constructor(object){return object}}class Stamp extends Base{#PI=2n;#E=3n;#pow=(a,b)=>"custom";static constants(){return Math.pow(Math.#PI,Math.#E)}static method(){return Math.#pow(Math.PI,Math.E)}}new Stamp(Math);try{console.log(Stamp.constants())}catch(error){console.log(error.name)}console.log(Stamp.method());
```

## prints {"mode":"minify","ecma":2022,"compress":{"inline":false},"mangle":false}: code

```
class Base{constructor(object){return object}}class Stamp extends Base{#PI=2n;#E=3n;#pow=(a,b)=>`custom`;static constants(){return Math.pow(Math.#PI,Math.#E)}static method(){return Math.#pow(Math.PI,Math.E)}}new Stamp(Math);try{console.log(Stamp.constants())}catch(error){console.log(error.name)}console.log(Stamp.method());
```

## prints {"mode":"copy"}: code

```
class Base {
	constructor(object) { return object; }
}
class Stamp extends Base {
	#PI = 2n;
	#E = 3n;
	#pow = (a, b) => "custom";
	static constants() { return Math.pow(Math.#PI, Math.#E); }
	static method() { return Math.#pow(Math.PI, Math.E); }
}
new Stamp(Math);
try { console.log(Stamp.constants()); } catch (error) { console.log(error.name); }
console.log(Stamp.method());

```
