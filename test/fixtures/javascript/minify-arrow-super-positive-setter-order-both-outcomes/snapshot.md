## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,16] =[16,17] [[17,18] ][18,19] ,[19,20] name[20,24] =[24,25] num[25,26] ;[26,27] class[27,32] name[33,37] {[37,38] name[38,49] ([49,50] )[50,51] {[51,52] name[52,58] .[58,59] name[59,63] ([63,64] string[64,71|65,70]="super" )[71,72] }[72,73] name[73,76] name[77,78] ([78,79] name[79,84] )[84,85] {[85,86] name[86,92] .[92,93] name[93,97] ([97,98] string[98,104|99,103]="set:" +/-[104,105] name[105,110] )[110,111] }[111,112] }[112,113] function[113,121] name[122,126] ([126,127] )[127,128] {[128,129] name[129,135] .[135,136] name[136,140] ([140,141] string[141,147|142,146]="test" )[147,148] ;[148,149] return[149,155] name[156,160] ++/--[160,162] ==/!=/===/!==[162,165] num[165,166] }[166,167] function[167,175] name[176,179] ([179,180] name[180,182] )[182,183] {[183,184] name[184,190] .[190,191] name[191,195] ([195,196] string[196,201|197,200]="use" )[201,202] ;[202,203] name[203,205] ([205,206] )[206,207] }[207,208] class[208,213] name[214,219] extends[220,227] name[228,232] {[232,233] name[233,244] ([244,245] )[245,246] {[246,247] name[247,250] ([250,251] ([251,252] )[252,253] =>[253,255] {[255,256] super[256,261] ([261,262] )[262,263] ;[263,264] name[264,268] ([268,269] )[269,270] ?[270,271] this[271,275] .[275,276] name[276,277] =[277,278] num[278,279] :[279,280] this[280,284] .[284,285] name[285,286] =[286,287] num[287,288] }[288,289] )[289,290] }[290,291] }[291,292] new[292,295] name[296,301] ;[301,302] new[302,305] name[306,311] ;[311,312] name[312,319] .[319,320] name[320,323] ([323,324] name[324,330] .[330,331] name[331,335] ([335,336] string[336,339|337,338]="," )[339,340] )[340,341] }[341,342] )[342,343] ([343,344] )[344,345] ;[345,346] end=347
```

## parses: tree

```
Program[0,347] sourceType="module"
  body: ExpressionStatement[0,346]
    expression: CallExpression[0,345]
      callee: ArrowFunctionExpression[1,342]
        body: BlockStatement[5,342]
          body[0]: VariableDeclaration[6,27] kind="let"
            declarations[0]: VariableDeclarator[10,19]
              id: Identifier[10,16] name="events"
              init: ArrayExpression[17,19]
            declarations[1]: VariableDeclarator[20,26]
              id: Identifier[20,24] name="pick"
              init: Literal[25,26] value=0 raw="0"
          body[1]: ClassDeclaration[27,113]
            id: Identifier[33,37] name="Base"
            body: ClassBody[37,113]
              body[0]: MethodDefinition[38,73] kind="constructor"
                key: Identifier[38,49] name="constructor"
                value: FunctionExpression[49,73]
                  body: BlockStatement[51,73]
                    body: ExpressionStatement[52,72]
                      expression: CallExpression[52,72]
                        callee: MemberExpression[52,63]
                          object: Identifier[52,58] name="events"
                          property: Identifier[59,63] name="push"
                        arguments: Literal[64,71] value="super" raw="\"super\""
              body[1]: MethodDefinition[73,112] kind="set"
                key: Identifier[77,78] name="k"
                value: FunctionExpression[78,112]
                  params: Identifier[79,84] name="value"
                  body: BlockStatement[85,112]
                    body: ExpressionStatement[86,111]
                      expression: CallExpression[86,111]
                        callee: MemberExpression[86,97]
                          object: Identifier[86,92] name="events"
                          property: Identifier[93,97] name="push"
                        arguments: BinaryExpression[98,110] operator="+"
                          left: Literal[98,104] value="set:" raw="\"set:\""
                          right: Identifier[105,110] name="value"
          body[2]: FunctionDeclaration[113,167]
            id: Identifier[122,126] name="test"
            body: BlockStatement[128,167]
              body[0]: ExpressionStatement[129,149]
                expression: CallExpression[129,148]
                  callee: MemberExpression[129,140]
                    object: Identifier[129,135] name="events"
                    property: Identifier[136,140] name="push"
                  arguments: Literal[141,147] value="test" raw="\"test\""
              body[1]: ReturnStatement[149,166]
                argument: BinaryExpression[156,166] operator="==="
                  left: UpdateExpression[156,162] operator="++"
                    argument: Identifier[156,160] name="pick"
                  right: Literal[165,166] value=0 raw="0"
          body[3]: FunctionDeclaration[167,208]
            id: Identifier[176,179] name="use"
            params: Identifier[180,182] name="fn"
            body: BlockStatement[183,208]
              body[0]: ExpressionStatement[184,203]
                expression: CallExpression[184,202]
                  callee: MemberExpression[184,195]
                    object: Identifier[184,190] name="events"
                    property: Identifier[191,195] name="push"
                  arguments: Literal[196,201] value="use" raw="\"use\""
              body[1]: ExpressionStatement[203,207]
                expression: CallExpression[203,207]
                  callee: Identifier[203,205] name="fn"
          body[4]: ClassDeclaration[208,292]
            id: Identifier[214,219] name="Outer"
            superClass: Identifier[228,232] name="Base"
            body: ClassBody[232,292]
              body: MethodDefinition[233,291] kind="constructor"
                key: Identifier[233,244] name="constructor"
                value: FunctionExpression[244,291]
                  body: BlockStatement[246,291]
                    body: ExpressionStatement[247,290]
                      expression: CallExpression[247,290]
                        callee: Identifier[247,250] name="use"
                        arguments: ArrowFunctionExpression[251,289]
                          body: BlockStatement[255,289]
                            body[0]: ExpressionStatement[256,264]
                              expression: CallExpression[256,263]
                                callee: Super[256,261]
                            body[1]: ExpressionStatement[264,288]
                              expression: ConditionalExpression[264,288]
                                test: CallExpression[264,270]
                                  callee: Identifier[264,268] name="test"
                                consequent: AssignmentExpression[271,279] operator="="
                                  left: MemberExpression[271,277]
                                    object: ThisExpression[271,275]
                                    property: Identifier[276,277] name="k"
                                  right: Literal[278,279] value=1 raw="1"
                                alternate: AssignmentExpression[280,288] operator="="
                                  left: MemberExpression[280,286]
                                    object: ThisExpression[280,284]
                                    property: Identifier[285,286] name="k"
                                  right: Literal[287,288] value=2 raw="2"
          body[5]: ExpressionStatement[292,302]
            expression: NewExpression[292,301]
              callee: Identifier[296,301] name="Outer"
          body[6]: ExpressionStatement[302,312]
            expression: NewExpression[302,311]
              callee: Identifier[306,311] name="Outer"
          body[7]: ExpressionStatement[312,341]
            expression: CallExpression[312,341]
              callee: MemberExpression[312,323]
                object: Identifier[312,319] name="console"
                property: Identifier[320,323] name="log"
              arguments: CallExpression[324,340]
                callee: MemberExpression[324,335]
                  object: Identifier[324,330] name="events"
                  property: Identifier[331,335] name="join"
                arguments: Literal[336,339] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let events = [], pick = 0;
    class Base {
      constructor() {
        events.push("super");
      }
      set k(value) {
        events.push("set:" + value);
      }
    }
    function test() {
      events.push("test");
      return pick++ === 0;
    }
    function use(fn) {
      events.push("use");
      fn();
    }
    class Outer extends Base {
      constructor() {
        use(
          () => {
            super();
            test() ? this.k = 1 : this.k = 2;
          }
        );
      }
    }
    new Outer;
    new Outer;
    console.log(events.join(","));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let events=[],pick=0;class Base{constructor(){events.push("super")}set k(value){events.push("set:"+value)}}function test(){events.push("test");return pick++===0}function use(fn){events.push("use");fn()}class Outer extends Base{constructor(){use(()=>{super();test()?this.k=1:this.k=2})}}new Outer;new Outer;console.log(events.join(","))})();
```

## prints {"compress":{"passes":2,"ecma":2020,"pure_getters":false},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
{let events=[],pick=0;class Base{constructor(){events.push(`super`)}set k(value){events.push(`set:`+value)}}class Outer extends Base{constructor(){!function(fn){events.push(`use`),fn()}(()=>{super(),this.k=(events.push(`test`),pick++===0)?1:2})}}new Outer,new Outer,console.log(events.join(`,`))}
```

## prints {"mode":"copy"}: code

```
(()=>{let events=[],pick=0;class Base{constructor(){events.push("super")}set k(value){events.push("set:"+value)}}function test(){events.push("test");return pick++===0}function use(fn){events.push("use");fn()}class Outer extends Base{constructor(){use(()=>{super();test()?this.k=1:this.k=2})}}new Outer;new Outer;console.log(events.join(","))})();

```
