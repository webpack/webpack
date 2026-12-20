## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,16] =[16,17] [[17,18] ][18,19] ;[19,20] class[20,25] name[26,30] {[30,31] }[31,32] function[32,40] name[41,45] ([45,46] )[46,47] {[47,48] name[48,54] .[54,55] name[55,59] ([59,60] string[60,66|61,65]="test" )[66,67] ;[67,68] return[68,74] true[75,79] }[79,80] class[80,85] name[86,91] extends[92,99] name[100,104] {[104,105] name[105,116] ([116,117] )[117,118] {[118,119] ([119,120] ([120,121] )[121,122] =>[122,124] {[124,125] name[125,129] ([129,130] )[130,131] ?[131,132] this[132,136] .[136,137] name[137,138] =[138,139] num[139,140] :[140,141] this[141,145] .[145,146] name[146,147] =[147,148] num[148,149] ;[149,150] super[150,155] ([155,156] )[156,157] }[157,158] )[158,159] ([159,160] )[160,161] }[161,162] }[162,163] try[163,166] {[166,167] new[167,170] name[171,176] }[176,177] catch[177,182] ([182,183] name[183,188] )[188,189] {[189,190] name[190,196] .[196,197] name[197,201] ([201,202] name[202,207] .[207,208] name[208,212] )[212,213] }[213,214] name[214,221] .[221,222] name[222,225] ([225,226] name[226,232] .[232,233] name[233,237] ([237,238] string[238,241|239,240]="," )[241,242] )[242,243] }[243,244] )[244,245] ([245,246] )[246,247] ;[247,248] end=249
```

## parses: tree

```
Program[0,249] sourceType="module"
  body: ExpressionStatement[0,248]
    expression: CallExpression[0,247]
      callee: ArrowFunctionExpression[1,244]
        body: BlockStatement[5,244]
          body[0]: VariableDeclaration[6,20] kind="let"
            declarations: VariableDeclarator[10,19]
              id: Identifier[10,16] name="events"
              init: ArrayExpression[17,19]
          body[1]: ClassDeclaration[20,32]
            id: Identifier[26,30] name="Base"
            body: ClassBody[30,32]
          body[2]: FunctionDeclaration[32,80]
            id: Identifier[41,45] name="test"
            body: BlockStatement[47,80]
              body[0]: ExpressionStatement[48,68]
                expression: CallExpression[48,67]
                  callee: MemberExpression[48,59]
                    object: Identifier[48,54] name="events"
                    property: Identifier[55,59] name="push"
                  arguments: Literal[60,66] value="test" raw="\"test\""
              body[1]: ReturnStatement[68,79]
                argument: Literal[75,79] value=true raw="true"
          body[3]: ClassDeclaration[80,163]
            id: Identifier[86,91] name="Outer"
            superClass: Identifier[100,104] name="Base"
            body: ClassBody[104,163]
              body: MethodDefinition[105,162] kind="constructor"
                key: Identifier[105,116] name="constructor"
                value: FunctionExpression[116,162]
                  body: BlockStatement[118,162]
                    body: ExpressionStatement[119,161]
                      expression: CallExpression[119,161]
                        callee: ArrowFunctionExpression[120,158]
                          body: BlockStatement[124,158]
                            body[0]: ExpressionStatement[125,150]
                              expression: ConditionalExpression[125,149]
                                test: CallExpression[125,131]
                                  callee: Identifier[125,129] name="test"
                                consequent: AssignmentExpression[132,140] operator="="
                                  left: MemberExpression[132,138]
                                    object: ThisExpression[132,136]
                                    property: Identifier[137,138] name="k"
                                  right: Literal[139,140] value=1 raw="1"
                                alternate: AssignmentExpression[141,149] operator="="
                                  left: MemberExpression[141,147]
                                    object: ThisExpression[141,145]
                                    property: Identifier[146,147] name="k"
                                  right: Literal[148,149] value=2 raw="2"
                            body[1]: ExpressionStatement[150,157]
                              expression: CallExpression[150,157]
                                callee: Super[150,155]
          body[4]: TryStatement[163,214]
            block: BlockStatement[166,177]
              body: ExpressionStatement[167,176]
                expression: NewExpression[167,176]
                  callee: Identifier[171,176] name="Outer"
            handler: CatchClause[177,214]
              param: Identifier[183,188] name="error"
              body: BlockStatement[189,214]
                body: ExpressionStatement[190,213]
                  expression: CallExpression[190,213]
                    callee: MemberExpression[190,201]
                      object: Identifier[190,196] name="events"
                      property: Identifier[197,201] name="push"
                    arguments: MemberExpression[202,212]
                      object: Identifier[202,207] name="error"
                      property: Identifier[208,212] name="name"
          body[5]: ExpressionStatement[214,243]
            expression: CallExpression[214,243]
              callee: MemberExpression[214,225]
                object: Identifier[214,221] name="console"
                property: Identifier[222,225] name="log"
              arguments: CallExpression[226,242]
                callee: MemberExpression[226,237]
                  object: Identifier[226,232] name="events"
                  property: Identifier[233,237] name="join"
                arguments: Literal[238,241] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let events = [];
    class Base {}
    function test() {
      events.push("test");
      return true;
    }
    class Outer extends Base {
      constructor() {
        (
          () => {
            test() ? this.k = 1 : this.k = 2;
            super();
          }
        )();
      }
    }
    try {
      new Outer();
    } catch (error) {
      events.push(error.name);
    }
    console.log(events.join(","));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let events=[];class Base{}function test(){events.push("test");return true}class Outer extends Base{constructor(){(()=>{test()?this.k=1:this.k=2;super()})()}}try{new Outer}catch(error){events.push(error.name)}console.log(events.join(","))})();
```

## prints {"compress":{"passes":2,"ecma":2020,"pure_getters":false},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
{let events=[];class Base{}class Outer extends Base{constructor(){events.push(`test`),this.k=1,super()}}try{new Outer}catch(error){events.push(error.name)}console.log(events.join(`,`))}
```

## prints {"mode":"copy"}: code

```
(()=>{let events=[];class Base{}function test(){events.push("test");return true}class Outer extends Base{constructor(){(()=>{test()?this.k=1:this.k=2;super()})()}}try{new Outer}catch(error){events.push(error.name)}console.log(events.join(","))})();

```
