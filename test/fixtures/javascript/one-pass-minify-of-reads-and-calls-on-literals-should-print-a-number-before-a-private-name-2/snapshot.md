## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] class[14,19] name[20,21] {[22,23] privateId[24,26|25,26]="x" =[27,28] num[29,30] ;[30,31] name[32,38] name[39,43] ([43,44] )[44,45] {[46,47] try[48,51] {[52,53] return[54,60] num[61,64] comment[64,75|66,73|64,66]/* .[75,76] privateId[76,78|77,78]="x" ;[78,79] }[80,81] catch[82,87] ([88,89] name[89,90] )[90,91] {[92,93] return[94,100] name[101,102] .[102,103] name[103,107] ;[107,108] }[109,110] }[111,112] }[113,114] name[115,118] .[118,119] name[119,123] ([123,124] name[124,125] .[125,126] name[126,130] ([130,131] )[131,132] ,[132,133] num[134,137] comment[137,148|139,146|137,139]/* .[148,149] name[149,156] ([156,157] num[157,158] )[158,159] ,[159,160] num[161,164] comment[164,175|166,173|164,166]/* .[175,176] name[176,183] ([183,184] num[184,185] )[185,186] )[186,187] ;[187,188] name[189,196] .[196,197] name[197,200] ([200,201] name[201,204] .[204,205] name[205,209] ([209,210] )[210,211] )[211,212] ;[212,213] end=214
```

## parses: tree

```
Program[0,214] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: ClassDeclaration[14,114]
    id: Identifier[20,21] name="C"
    body: ClassBody[22,114]
      body[0]: PropertyDefinition[24,31]
        key: PrivateIdentifier[24,26] name="x"
        value: Literal[29,30] value=1 raw="1"
      body[1]: MethodDefinition[32,112] static kind="method"
        key: Identifier[39,43] name="read"
        value: FunctionExpression[43,112]
          body: BlockStatement[46,112]
            body: TryStatement[48,110]
              block: BlockStatement[52,81]
                body: ReturnStatement[54,79]
                  argument: MemberExpression[61,78]
                    object: Literal[61,64] value=123 raw="123"
                    property: PrivateIdentifier[76,78] name="x"
              handler: CatchClause[82,110]
                param: Identifier[89,90] name="e"
                body: BlockStatement[92,110]
                  body: ReturnStatement[94,108]
                    argument: MemberExpression[101,107]
                      object: Identifier[101,102] name="e"
                      property: Identifier[103,107] name="name"
  body[2]: ExpressionStatement[115,188]
    expression: CallExpression[115,187]
      callee: MemberExpression[115,123]
        object: Identifier[115,118] name="log"
        property: Identifier[119,123] name="push"
      arguments[0]: CallExpression[124,132]
        callee: MemberExpression[124,130]
          object: Identifier[124,125] name="C"
          property: Identifier[126,130] name="read"
      arguments[1]: CallExpression[134,159]
        callee: MemberExpression[134,156]
          object: Literal[134,137] value=123 raw="123"
          property: Identifier[149,156] name="toFixed"
        arguments: Literal[157,158] value=1 raw="1"
      arguments[2]: CallExpression[161,186]
        callee: MemberExpression[161,183]
          object: Literal[161,164] value=1.5 raw="1.5"
          property: Identifier[176,183] name="toFixed"
        arguments: Literal[184,185] value=2 raw="2"
  body[3]: ExpressionStatement[189,213]
    expression: CallExpression[189,212]
      callee: MemberExpression[189,200]
        object: Identifier[189,196] name="console"
        property: Identifier[197,200] name="log"
      arguments: CallExpression[201,211]
        callee: MemberExpression[201,209]
          object: Identifier[201,204] name="log"
          property: Identifier[205,209] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
class C {
  #x=1;
  static read() {
    try {
      return 123..#x;
    } catch (e) {
      return e.name;
    }
  }
}
log.push(C.read(), 123..toFixed(1), 1.5.toFixed(2));
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];class C{#x=1;static read(){try{return 123..#x}catch(e){return e.name}}}log.push(C.read(),123..toFixed(1),1.5.toFixed(2));console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];class C{#x=1;static read(){try{return 123/*! kept */.#x}catch(e){return e.name}}}log.push(C.read(),123/*! kept */.toFixed(1),1.5/*! kept */.toFixed(2)),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = []; class C { #x = 1; static read() { try { return 123/*! kept */.#x; } catch (e) { return e.name; } } } log.push(C.read(), 123/*! kept */.toFixed(1), 1.5/*! kept */.toFixed(2)); console.log(log.join());

```
