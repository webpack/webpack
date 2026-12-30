## tokenizes: tokens

```
name[0,3] name[4,10] =[10,11] [[11,12] ][12,13] ,[13,14] name[14,15] =[15,16] num[16,17] ;[17,18] function[18,26] name[27,31] ([31,32] )[32,33] {[33,34] name[34,40] .[40,41] name[41,45] ([45,46] string[46,52|47,51]="test" )[52,53] ;[53,54] throw[54,59] name[60,65] ([65,66] string[66,72|67,71]="boom" )[72,73] }[73,74] try[74,77] {[77,78] switch[78,84] ([84,85] true[85,89] )[89,90] {[90,91] case[91,95] name[96,100] ([100,101] )[101,102] :[102,103] name[103,109] .[109,110] name[110,114] ([114,115] string[115,120|116,119]="bad" )[120,121] ;[121,122] break[122,127] ;[127,128] case[128,132] name[133,134] ==/!=/===/!==[134,136] num[136,137] :[137,138] name[138,144] .[144,145] name[145,149] ([149,150] string[150,156|151,155]="bad2" )[156,157] }[157,158] }[158,159] catch[159,164] ([164,165] name[165,166] )[166,167] {[167,168] name[168,175] .[175,176] name[176,179] ([179,180] name[180,181] .[181,182] name[182,189] ,[189,190] name[190,196] .[196,197] name[197,201] ([201,202] string[202,205|203,204]="|" )[205,206] )[206,207] }[207,208] end=209
```

## parses: tree

```
Program[0,209] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="let"
    declarations[0]: VariableDeclarator[4,13]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[11,13]
    declarations[1]: VariableDeclarator[14,17]
      id: Identifier[14,15] name="i"
      init: Literal[16,17] value=1 raw="1"
  body[1]: FunctionDeclaration[18,74]
    id: Identifier[27,31] name="test"
    body: BlockStatement[33,74]
      body[0]: ExpressionStatement[34,54]
        expression: CallExpression[34,53]
          callee: MemberExpression[34,45]
            object: Identifier[34,40] name="events"
            property: Identifier[41,45] name="push"
          arguments: Literal[46,52] value="test" raw="'test'"
      body[1]: ThrowStatement[54,73]
        argument: CallExpression[60,73]
          callee: Identifier[60,65] name="Error"
          arguments: Literal[66,72] value="boom" raw="'boom'"
  body[2]: TryStatement[74,208]
    block: BlockStatement[77,159]
      body: SwitchStatement[78,158]
        discriminant: Literal[85,89] value=true raw="true"
        cases[0]: SwitchCase[91,128]
          test: CallExpression[96,102]
            callee: Identifier[96,100] name="test"
          consequent[0]: ExpressionStatement[103,122]
            expression: CallExpression[103,121]
              callee: MemberExpression[103,114]
                object: Identifier[103,109] name="events"
                property: Identifier[110,114] name="push"
              arguments: Literal[115,120] value="bad" raw="'bad'"
          consequent[1]: BreakStatement[122,128]
        cases[1]: SwitchCase[128,157]
          test: BinaryExpression[133,137] operator="=="
            left: Identifier[133,134] name="i"
            right: Literal[136,137] value=1 raw="1"
          consequent: ExpressionStatement[138,157]
            expression: CallExpression[138,157]
              callee: MemberExpression[138,149]
                object: Identifier[138,144] name="events"
                property: Identifier[145,149] name="push"
              arguments: Literal[150,156] value="bad2" raw="'bad2'"
    handler: CatchClause[159,208]
      param: Identifier[165,166] name="e"
      body: BlockStatement[167,208]
        body: ExpressionStatement[168,207]
          expression: CallExpression[168,207]
            callee: MemberExpression[168,179]
              object: Identifier[168,175] name="console"
              property: Identifier[176,179] name="log"
            arguments[0]: MemberExpression[180,189]
              object: Identifier[180,181] name="e"
              property: Identifier[182,189] name="message"
            arguments[1]: CallExpression[190,206]
              callee: MemberExpression[190,201]
                object: Identifier[190,196] name="events"
                property: Identifier[197,201] name="join"
              arguments: Literal[202,205] value="|" raw="'|'"
```

## prints {"mode":"beautify"}: code

```
let events = [], i = 1;
function test() {
  events.push("test");
  throw Error("boom");
}
try {
  switch (true) {
    case test():
      events.push("bad");
      break;
    case i == 1:
      events.push("bad2");
  }
} catch (e) {
  console.log(e.message, events.join("|"));
}
```

## prints {"mode":"minify"}: code

```
let events=[],i=1;function test(){events.push("test");throw Error("boom")}try{switch(true){case test():events.push("bad");break;case i==1:events.push("bad2")}}catch(e){console.log(e.message,events.join("|"))}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
let events=[],i=1;function test(){events.push(`test`);throw Error(`boom`)}try{switch(!0){case test():events.push(`bad`);break;case i==1:events.push(`bad2`)}}catch(e){console.log(e.message,events.join(`|`))}
```

## prints {"mode":"copy"}: code

```
let events=[],i=1;function test(){events.push('test');throw Error('boom')}try{switch(true){case test():events.push('bad');break;case i==1:events.push('bad2')}}catch(e){console.log(e.message,events.join('|'))}

```
