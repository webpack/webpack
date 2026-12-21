## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,19] )[19,20] {[21,22] return[27,33] ([34,35] function[35,43] ([44,45] name[45,46] ,[46,47] name[48,49] ,[49,50] name[51,52] )[52,53] {[54,55] return[64,70] [[71,72] name[72,73] ,[73,74] name[75,76] ][76,77] ;[77,78] }[83,84] )[84,85] ([85,86] ...[86,89] name[89,95] ,[95,96] num[97,98] )[98,99] ;[99,100] }[101,102] const[104,109] name[110,116] =[117,118] [[119,120] ][120,121] ;[121,122] const[123,128] name[129,135] =[136,137] {[138,139] [[144,145] name[145,151] .[151,152] name[152,160] ][160,161] ([161,162] )[162,163] {[164,165] name[174,180] .[180,181] name[181,185] ([185,186] string[186,196|187,195]="iterator" )[196,197] ;[197,198] name[207,210] name[211,216] =[217,218] num[219,220] ;[220,221] return[231,237] {[238,239] name[252,256] ([256,257] )[257,258] {[259,260] name[277,283] .[283,284] name[284,288] ([288,289] `[289,290] template[290,295] ${[295,297] name[297,302] }[302,303] template[303,303] `[303,304] )[304,305] ;[305,306] if[324,326] ([327,328] name[328,333] </>/<=/>=[334,335] num[336,337] )[337,338] {[339,340] return[361,367] {[368,369] name[370,375] :[375,376] ++/--[377,379] name[379,384] ,[384,385] name[386,390] :[390,391] false[392,397] }[398,399] ;[399,400] }[417,418] return[436,442] {[443,444] name[445,449] :[449,450] true[451,455] }[456,457] ;[457,458] }[471,472] ,[472,473] }[482,483] ;[483,484] }[489,490] ,[490,491] }[492,493] ;[493,494] const[496,501] name[502,508] =[509,510] name[511,514] ([514,515] name[515,521] )[521,522] ;[522,523] name[524,531] .[531,532] name[532,535] ([535,536] name[536,542] .[542,543] name[543,547] ([547,548] string[548,551|549,550]="," )[551,552] ,[552,553] name[554,558] .[558,559] name[559,568] ([568,569] name[569,575] )[575,576] )[576,577] ;[577,578] end=579
```

## parses: tree

```
Program[0,579] sourceType="module"
  body[0]: FunctionDeclaration[0,102]
    id: Identifier[9,12] name="run"
    params: Identifier[13,19] name="values"
    body: BlockStatement[21,102]
      body: ReturnStatement[27,100]
        argument: CallExpression[34,99]
          callee: FunctionExpression[35,84]
            params[0]: Identifier[45,46] name="a"
            params[1]: Identifier[48,49] name="b"
            params[2]: Identifier[51,52] name="c"
            body: BlockStatement[54,84]
              body: ReturnStatement[64,78]
                argument: ArrayExpression[71,77]
                  elements[0]: Identifier[72,73] name="a"
                  elements[1]: Identifier[75,76] name="c"
          arguments[0]: SpreadElement[86,95]
            argument: Identifier[89,95] name="values"
          arguments[1]: Literal[97,98] value=3 raw="3"
  body[1]: VariableDeclaration[104,122] kind="const"
    declarations: VariableDeclarator[110,121]
      id: Identifier[110,116] name="events"
      init: ArrayExpression[119,121]
  body[2]: VariableDeclaration[123,494] kind="const"
    declarations: VariableDeclarator[129,493]
      id: Identifier[129,135] name="values"
      init: ObjectExpression[138,493]
        properties: Property[144,490] computed method kind="init"
          key: MemberExpression[145,160]
            object: Identifier[145,151] name="Symbol"
            property: Identifier[152,160] name="iterator"
          value: FunctionExpression[161,490]
            body: BlockStatement[164,490]
              body[0]: ExpressionStatement[174,198]
                expression: CallExpression[174,197]
                  callee: MemberExpression[174,185]
                    object: Identifier[174,180] name="events"
                    property: Identifier[181,185] name="push"
                  arguments: Literal[186,196] value="iterator" raw="\"iterator\""
              body[1]: VariableDeclaration[207,221] kind="let"
                declarations: VariableDeclarator[211,220]
                  id: Identifier[211,216] name="index"
                  init: Literal[219,220] value=0 raw="0"
              body[2]: ReturnStatement[231,484]
                argument: ObjectExpression[238,483]
                  properties: Property[252,472] method kind="init"
                    key: Identifier[252,256] name="next"
                    value: FunctionExpression[256,472]
                      body: BlockStatement[259,472]
                        body[0]: ExpressionStatement[277,306]
                          expression: CallExpression[277,305]
                            callee: MemberExpression[277,288]
                              object: Identifier[277,283] name="events"
                              property: Identifier[284,288] name="push"
                            arguments: TemplateLiteral[289,304]
                              quasis[0]: TemplateElement[290,295] value={"raw":"next:","cooked":"next:"}
                              quasis[1]: TemplateElement[303,303] value={"raw":"","cooked":""} tail
                              expressions: Identifier[297,302] name="index"
                        body[1]: IfStatement[324,418]
                          test: BinaryExpression[328,337] operator="<"
                            left: Identifier[328,333] name="index"
                            right: Literal[336,337] value=2 raw="2"
                          consequent: BlockStatement[339,418]
                            body: ReturnStatement[361,400]
                              argument: ObjectExpression[368,399]
                                properties[0]: Property[370,384] kind="init"
                                  key: Identifier[370,375] name="value"
                                  value: UpdateExpression[377,384] prefix operator="++"
                                    argument: Identifier[379,384] name="index"
                                properties[1]: Property[386,397] kind="init"
                                  key: Identifier[386,390] name="done"
                                  value: Literal[392,397] value=false raw="false"
                        body[2]: ReturnStatement[436,458]
                          argument: ObjectExpression[443,457]
                            properties: Property[445,455] kind="init"
                              key: Identifier[445,449] name="done"
                              value: Literal[451,455] value=true raw="true"
  body[3]: VariableDeclaration[496,523] kind="const"
    declarations: VariableDeclarator[502,522]
      id: Identifier[502,508] name="result"
      init: CallExpression[511,522]
        callee: Identifier[511,514] name="run"
        arguments: Identifier[515,521] name="values"
  body[4]: ExpressionStatement[524,578]
    expression: CallExpression[524,577]
      callee: MemberExpression[524,535]
        object: Identifier[524,531] name="console"
        property: Identifier[532,535] name="log"
      arguments[0]: CallExpression[536,552]
        callee: MemberExpression[536,547]
          object: Identifier[536,542] name="events"
          property: Identifier[543,547] name="join"
        arguments: Literal[548,551] value="," raw="\",\""
      arguments[1]: CallExpression[554,576]
        callee: MemberExpression[554,568]
          object: Identifier[554,558] name="JSON"
          property: Identifier[559,568] name="stringify"
        arguments: Identifier[569,575] name="result"
```

## prints {"mode":"beautify"}: code

```
function run(values) {
  return function (a, b, c) {
    return [a, c];
  }(...values, 3);
}

const events = [];
const values = {
  [Symbol.iterator]() {
    events.push("iterator");
    let index = 0;

    return {
      next() {
        events.push(`next:${index}`);

        if (index < 2) {
          return { value: ++index, done: false };
        }

        return { done: true };
      },
    };
  },
};

const result = run(values);
console.log(events.join(","), JSON.stringify(result));
```

## prints {"mode":"minify"}: code

```
function run(values){return function(a,b,c){return[a,c]}(...values,3)}const events=[];const values={[Symbol.iterator](){events.push("iterator");let index=0;return{next(){events.push(`next:${index}`);if(index<2){return{value:++index,done:false}}return{done:true}}}}};const result=run(values);console.log(events.join(","),JSON.stringify(result));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
function run(e){return function(e,n,t){return[e,t]}(...e,3)}const events=[],values={[Symbol.iterator](){events.push(`iterator`);let e=0;return{next(){return events.push(`next:${e}`),e<2?{value:++e,done:!1}:{done:!0}}}}},result=run(values);console.log(events.join(`,`),JSON.stringify(result));
```

## prints {"mode":"copy"}: code

```
function run(values) {
    return (function (a, b, c) {
        return [a, c];
    })(...values, 3);
}

const events = [];
const values = {
    [Symbol.iterator]() {
        events.push("iterator");
        let index = 0;

        return {
            next() {
                events.push(`next:${index}`);

                if (index < 2) {
                    return { value: ++index, done: false };
                }

                return { done: true };
            },
        };
    },
};

const result = run(values);
console.log(events.join(","), JSON.stringify(result));

```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020,"unsafe_arrows":true},"mangle":true,"module":false,"ecma":2020}: code

```
function run(e){return((e,n,t)=>[e,t])(...e,3)}const events=[],values={[Symbol.iterator](){events.push(`iterator`);let e=0;return{next:()=>(events.push(`next:${e}`),e<2?{value:++e,done:!1}:{done:!0})}}},result=run(values);console.log(events.join(`,`),JSON.stringify(result));
```
