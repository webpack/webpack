## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,22] )[22,23] {[24,25] return[26,32] name[33,39] ([39,40] string[40,50|41,49]="shadowed" )[50,51] ;[51,52] }[53,54] name[55,62] .[62,63] name[63,66] ([66,67] name[67,73] ([73,74] name[74,79] =>[80,82] name[83,88] )[88,89] )[89,90] ;[90,91] const[92,97] name[98,103] =[104,105] {[106,107] name[108,116] ([116,117] )[117,118] {[119,120] name[121,128] .[128,129] name[129,132] ([132,133] string[133,142|134,141]="convert" )[142,143] ;[143,144] return[145,151] string[152,158|153,157]="name" ;[158,159] }[160,161] }[162,163] ;[163,164] name[165,172] .[172,173] name[173,176] ([176,177] typeof[177,183] name[184,190] ([190,191] name[191,196] )[196,197] )[197,198] ;[198,199] try[200,203] {[204,205] new[206,209] name[210,216] ([216,217] string[217,230|218,229]="constructor" )[230,231] ;[231,232] }[233,234] catch[235,240] ([241,242] name[242,247] )[247,248] {[249,250] name[251,258] .[258,259] name[259,262] ([262,263] name[263,268] .[268,269] name[269,273] )[273,274] ;[274,275] }[276,277] name[278,285] .[285,286] name[286,289] ([289,290] typeof[290,296] name[297,303] ([303,304] string[304,311|305,310]="first" ,[311,312] name[313,320] .[320,321] name[321,324] ([324,325] string[325,332|326,331]="extra" )[332,333] )[333,334] )[334,335] ;[335,336] end=337
```

## parses: tree

```
Program[0,337] sourceType="module"
  body[0]: FunctionDeclaration[0,54]
    id: Identifier[9,15] name="called"
    params: Identifier[16,22] name="Symbol"
    body: BlockStatement[24,54]
      body: ReturnStatement[26,52]
        argument: CallExpression[33,51]
          callee: Identifier[33,39] name="Symbol"
          arguments: Literal[40,50] value="shadowed" raw="\"shadowed\""
  body[1]: ExpressionStatement[55,91]
    expression: CallExpression[55,90]
      callee: MemberExpression[55,66]
        object: Identifier[55,62] name="console"
        property: Identifier[63,66] name="log"
      arguments: CallExpression[67,89]
        callee: Identifier[67,73] name="called"
        arguments: ArrowFunctionExpression[74,88] expression
          params: Identifier[74,79] name="value"
          body: Identifier[83,88] name="value"
  body[2]: VariableDeclaration[92,164] kind="const"
    declarations: VariableDeclarator[98,163]
      id: Identifier[98,103] name="value"
      init: ObjectExpression[106,163]
        properties: Property[108,161] method kind="init"
          key: Identifier[108,116] name="toString"
          value: FunctionExpression[116,161]
            body: BlockStatement[119,161]
              body[0]: ExpressionStatement[121,144]
                expression: CallExpression[121,143]
                  callee: MemberExpression[121,132]
                    object: Identifier[121,128] name="console"
                    property: Identifier[129,132] name="log"
                  arguments: Literal[133,142] value="convert" raw="\"convert\""
              body[1]: ReturnStatement[145,159]
                argument: Literal[152,158] value="name" raw="\"name\""
  body[3]: ExpressionStatement[165,199]
    expression: CallExpression[165,198]
      callee: MemberExpression[165,176]
        object: Identifier[165,172] name="console"
        property: Identifier[173,176] name="log"
      arguments: UnaryExpression[177,197] prefix operator="typeof"
        argument: CallExpression[184,197]
          callee: Identifier[184,190] name="Symbol"
          arguments: Identifier[191,196] name="value"
  body[4]: TryStatement[200,277]
    block: BlockStatement[204,234]
      body: ExpressionStatement[206,232]
        expression: NewExpression[206,231]
          callee: Identifier[210,216] name="Symbol"
          arguments: Literal[217,230] value="constructor" raw="\"constructor\""
    handler: CatchClause[235,277]
      param: Identifier[242,247] name="error"
      body: BlockStatement[249,277]
        body: ExpressionStatement[251,275]
          expression: CallExpression[251,274]
            callee: MemberExpression[251,262]
              object: Identifier[251,258] name="console"
              property: Identifier[259,262] name="log"
            arguments: MemberExpression[263,273]
              object: Identifier[263,268] name="error"
              property: Identifier[269,273] name="name"
  body[5]: ExpressionStatement[278,336]
    expression: CallExpression[278,335]
      callee: MemberExpression[278,289]
        object: Identifier[278,285] name="console"
        property: Identifier[286,289] name="log"
      arguments: UnaryExpression[290,334] prefix operator="typeof"
        argument: CallExpression[297,334]
          callee: Identifier[297,303] name="Symbol"
          arguments[0]: Literal[304,311] value="first" raw="\"first\""
          arguments[1]: CallExpression[313,333]
            callee: MemberExpression[313,324]
              object: Identifier[313,320] name="console"
              property: Identifier[321,324] name="log"
            arguments: Literal[325,332] value="extra" raw="\"extra\""
```

## prints {"mode":"beautify"}: code

```
function called(Symbol) {
  return Symbol("shadowed");
}
console.log(called((value) => value));
const value = {
  toString() {
    console.log("convert");
    return "name";
  },
};
console.log(typeof Symbol(value));
try {
  new Symbol("constructor");
} catch (error) {
  console.log(error.name);
}
console.log(typeof Symbol("first", console.log("extra")));
```

## prints {"mode":"minify"}: code

```
function called(Symbol){return Symbol("shadowed")}console.log(called(value=>value));const value={toString(){console.log("convert");return"name"}};console.log(typeof Symbol(value));try{new Symbol("constructor")}catch(error){console.log(error.name)}console.log(typeof Symbol("first",console.log("extra")));
```

## prints {"compress":{"defaults":false,"unsafe_symbols":true,"passes":10},"mangle":false,"mode":"minify"}: code

```
function called(Symbol){return Symbol("shadowed")}console.log(called(value=>value));const value={toString:()=>(console.log("convert"),"name")};console.log(typeof Symbol(value));try{new Symbol("constructor")}catch(error){console.log(error.name)}console.log(typeof Symbol("first",console.log("extra")));
```

## prints {"mode":"copy"}: code

```
function called(Symbol) { return Symbol("shadowed"); }
console.log(called(value => value));
const value = { toString() { console.log("convert"); return "name"; } };
console.log(typeof Symbol(value));
try { new Symbol("constructor"); } catch (error) { console.log(error.name); }
console.log(typeof Symbol("first", console.log("extra")));

```

## prints {"mode":"minify","compress":{"defaults":false,"unsafe_symbols":true},"mangle":false}: code

```
function called(Symbol){return Symbol("shadowed")}console.log(called(value=>value));const value={toString:()=>(console.log("convert"),"name")};console.log(typeof Symbol(value));try{new Symbol("constructor")}catch(error){console.log(error.name)}console.log(typeof Symbol("first",console.log("extra")));
```
