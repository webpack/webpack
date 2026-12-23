## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] function[20,28] name[29,35] ([35,36] name[36,41] )[41,42] {[43,44] name[49,55] .[55,56] name[56,60] ([60,61] name[61,66] )[66,67] ;[67,68] }[69,70] const[72,77] {[78,79] name[80,85] =[86,87] class[88,93] {[94,95] name[100,106] name[107,112] =[113,114] ([115,116] function[116,124] ([125,126] )[126,127] {[128,129] name[138,144] ([144,145] this[145,149] ==/!=/===/!==[150,153] name[154,163] )[163,164] ;[164,165] }[170,171] )[171,172] ([172,173] )[173,174] ;[174,175] }[176,177] }[178,179] =[180,181] {[182,183] }[183,184] ;[184,185] try[187,190] {[191,192] const[197,202] {[203,204] name[205,210] =[211,212] class[213,218] {[219,220] name[229,235] name[236,241] =[242,243] ([244,245] name[245,252] =[253,254] num[255,256] )[256,257] ;[257,258] }[263,264] }[265,266] =[267,268] {[269,270] }[270,271] ;[271,272] }[273,274] catch[275,280] {[281,282] name[287,293] ([293,294] string[294,320|295,319]="strict-assignment-throws" )[320,321] ;[321,322] }[323,324] name[326,333] .[333,334] name[334,337] ([337,338] name[338,344] .[344,345] name[345,349] ([349,350] string[350,353|351,352]="," )[353,354] )[354,355] ;[355,356] end=357
```

## parses: tree

```
Program[0,357] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: FunctionDeclaration[20,70]
    id: Identifier[29,35] name="record"
    params: Identifier[36,41] name="value"
    body: BlockStatement[43,70]
      body: ExpressionStatement[49,68]
        expression: CallExpression[49,67]
          callee: MemberExpression[49,60]
            object: Identifier[49,55] name="events"
            property: Identifier[56,60] name="push"
          arguments: Identifier[61,66] name="value"
  body[2]: VariableDeclaration[72,185] kind="const"
    declarations: VariableDeclarator[78,184]
      id: ObjectPattern[78,179]
        properties: Property[80,177] shorthand kind="init"
          key: Identifier[80,85] name="value"
          value: AssignmentPattern[80,177]
            left: Identifier[80,85] name="value"
            right: ClassExpression[88,177]
              body: ClassBody[94,177]
                body: PropertyDefinition[100,175] static
                  key: Identifier[107,112] name="field"
                  value: CallExpression[115,174]
                    callee: FunctionExpression[116,171]
                      body: BlockStatement[128,171]
                        body: ExpressionStatement[138,165]
                          expression: CallExpression[138,164]
                            callee: Identifier[138,144] name="record"
                            arguments: BinaryExpression[145,163] operator="==="
                              left: ThisExpression[145,149]
                              right: Identifier[154,163] name="undefined"
      init: ObjectExpression[182,184]
  body[3]: TryStatement[187,324]
    block: BlockStatement[191,274]
      body: VariableDeclaration[197,272] kind="const"
        declarations: VariableDeclarator[203,271]
          id: ObjectPattern[203,266]
            properties: Property[205,264] shorthand kind="init"
              key: Identifier[205,210] name="value"
              value: AssignmentPattern[205,264]
                left: Identifier[205,210] name="value"
                right: ClassExpression[213,264]
                  body: ClassBody[219,264]
                    body: PropertyDefinition[229,258] static
                      key: Identifier[236,241] name="field"
                      value: AssignmentExpression[245,256] operator="="
                        left: Identifier[245,252] name="missing"
                        right: Literal[255,256] value=1 raw="1"
          init: ObjectExpression[269,271]
    handler: CatchClause[275,324]
      body: BlockStatement[281,324]
        body: ExpressionStatement[287,322]
          expression: CallExpression[287,321]
            callee: Identifier[287,293] name="record"
            arguments: Literal[294,320] value="strict-assignment-throws" raw="\"strict-assignment-throws\""
  body[4]: ExpressionStatement[326,356]
    expression: CallExpression[326,355]
      callee: MemberExpression[326,337]
        object: Identifier[326,333] name="console"
        property: Identifier[334,337] name="log"
      arguments: CallExpression[338,354]
        callee: MemberExpression[338,349]
          object: Identifier[338,344] name="events"
          property: Identifier[345,349] name="join"
        arguments: Literal[350,353] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
const events = [];

function record(value) {
  events.push(value);
}

const {
  value = class {
    static field=function () {
      record(this === undefined);
    }();
  }
} = {};

try {
  const {
    value = class {
      static field=missing = 1;
    }
  } = {};
} catch {
  record("strict-assignment-throws");
}

console.log(events.join(","));
```

## prints {"mode":"minify"}: code

```
const events=[];function record(value){events.push(value)}const{value=class{static field=function(){record(this===undefined)}()}}={};try{const{value=class{static field=missing=1}}={}}catch{record("strict-assignment-throws")}console.log(events.join(","));
```

## prints {"mode":"minify","compress":{"defaults":true,"unused":true,"pure_getters":true,"passes":10},"mangle":false}: code

```
const events=[];function record(value){events.push(value)}const{value=class{static field=function(){record(!0)}()}}={};try{let{value=class{static field=missing=1}}={}}catch{record("strict-assignment-throws")}console.log(events.join(","));
```

## prints {"mode":"copy"}: code

```
const events = [];

function record(value) {
    events.push(value);
}

const { value = class {
    static field = (function () {
        record(this === undefined);
    })();
} } = {};

try {
    const { value = class {
        static field = (missing = 1);
    } } = {};
} catch {
    record("strict-assignment-throws");
}

console.log(events.join(","));

```

## prints {"mode":"minify","compress":{"defaults":true,"unused":true,"pure_getters":true,"passes":10},"mangle":false,"module":false}: code

```
const events=[];function record(value){events.push(value)}const{value=class{static field=function(){record(!0)}()}}={};try{let{value=class{static field=missing=1}}={}}catch{record("strict-assignment-throws")}console.log(events.join(","));
```
