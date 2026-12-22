## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] function[17,25] name[26,32] ([32,33] name[33,38] )[38,39] {[40,41] name[42,48] .[48,49] name[49,53] ([53,54] string[54,63|55,62]="target:" +/-[64,65] name[66,71] )[71,72] ;[72,73] this[74,78] .[78,79] name[79,84] =[85,86] name[87,92] ;[92,93] }[94,95] function[96,104] name[105,116] ([116,117] name[117,122] )[122,123] {[124,125] name[126,132] .[132,133] name[133,137] ([137,138] string[138,152|139,151]="replacement:" +/-[153,154] name[155,160] )[160,161] ;[161,162] this[163,167] .[167,168] name[168,173] =[174,175] name[176,181] ;[181,182] }[183,184] function[185,193] name[194,200] ([200,201] name[201,206] )[206,207] {[208,209] name[210,216] .[216,217] name[217,221] ([221,222] name[222,227] )[227,228] ;[228,229] return[230,236] name[237,242] ;[242,243] }[244,245] var[246,249] name[250,255] =[256,257] name[258,264] ;[264,265] var[266,269] name[270,276] ;[276,277] var[278,281] name[282,285] =[286,287] {[288,289] name[291,294] name[295,306] ([306,307] name[307,312] )[312,313] {[314,315] name[316,322] .[322,323] name[323,327] ([327,328] name[328,333] ==/!=/===/!==[334,337] name[338,344] )[344,345] ;[345,346] name[347,352] =[353,354] name[355,366] ;[366,367] }[368,369] ,[369,370] name[372,375] name[376,384] ([384,385] name[385,390] )[390,391] {[392,393] name[394,400] =[401,402] name[403,408] ;[408,409] name[410,416] .[416,417] name[417,421] ([421,422] string[422,432|423,431]="instance" )[432,433] ;[433,434] }[435,436] }[437,438] ;[438,439] name[440,446] .[446,447] name[447,451] ([451,452] string[452,460|453,459]="before" )[460,461] ;[461,462] name[463,466] .[466,467] name[467,478] =[479,480] name[481,486] ;[486,487] name[488,491] .[491,492] name[492,500] =[501,502] new[503,506] name[507,512] ([512,513] name[513,519] ([519,520] string[520,527|521,526]="first" )[527,528] ,[528,529] name[530,536] ([536,537] string[537,544|538,543]="extra" )[544,545] )[545,546] ;[546,547] name[548,555] .[555,556] name[556,559] ([559,560] name[560,566] .[566,567] name[567,571] ([571,572] string[572,575|573,574]="," )[575,576] ,[576,577] name[578,584] .[584,585] name[585,590] ,[590,591] name[592,598] instanceof[599,609] name[610,621] )[621,622] ;[622,623] end=624
```

## parses: tree

```
Program[0,624] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: FunctionDeclaration[17,95]
    id: Identifier[26,32] name="Target"
    params: Identifier[33,38] name="value"
    body: BlockStatement[40,95]
      body[0]: ExpressionStatement[42,73]
        expression: CallExpression[42,72]
          callee: MemberExpression[42,53]
            object: Identifier[42,48] name="events"
            property: Identifier[49,53] name="push"
          arguments: BinaryExpression[54,71] operator="+"
            left: Literal[54,63] value="target:" raw="\"target:\""
            right: Identifier[66,71] name="value"
      body[1]: ExpressionStatement[74,93]
        expression: AssignmentExpression[74,92] operator="="
          left: MemberExpression[74,84]
            object: ThisExpression[74,78]
            property: Identifier[79,84] name="value"
          right: Identifier[87,92] name="value"
  body[2]: FunctionDeclaration[96,184]
    id: Identifier[105,116] name="Replacement"
    params: Identifier[117,122] name="value"
    body: BlockStatement[124,184]
      body[0]: ExpressionStatement[126,162]
        expression: CallExpression[126,161]
          callee: MemberExpression[126,137]
            object: Identifier[126,132] name="events"
            property: Identifier[133,137] name="push"
          arguments: BinaryExpression[138,160] operator="+"
            left: Literal[138,152] value="replacement:" raw="\"replacement:\""
            right: Identifier[155,160] name="value"
      body[1]: ExpressionStatement[163,182]
        expression: AssignmentExpression[163,181] operator="="
          left: MemberExpression[163,173]
            object: ThisExpression[163,167]
            property: Identifier[168,173] name="value"
          right: Identifier[176,181] name="value"
  body[3]: FunctionDeclaration[185,245]
    id: Identifier[194,200] name="effect"
    params: Identifier[201,206] name="value"
    body: BlockStatement[208,245]
      body[0]: ExpressionStatement[210,229]
        expression: CallExpression[210,228]
          callee: MemberExpression[210,221]
            object: Identifier[210,216] name="events"
            property: Identifier[217,221] name="push"
          arguments: Identifier[222,227] name="value"
      body[1]: ReturnStatement[230,243]
        argument: Identifier[237,242] name="value"
  body[4]: VariableDeclaration[246,265] kind="var"
    declarations: VariableDeclarator[250,264]
      id: Identifier[250,255] name="Alias"
      init: Identifier[258,264] name="Target"
  body[5]: VariableDeclaration[266,277] kind="var"
    declarations: VariableDeclarator[270,276]
      id: Identifier[270,276] name="result"
  body[6]: VariableDeclaration[278,439] kind="var"
    declarations: VariableDeclarator[282,438]
      id: Identifier[282,285] name="out"
      init: ObjectExpression[288,438]
        properties[0]: Property[291,369] kind="set"
          key: Identifier[295,306] name="Constructor"
          value: FunctionExpression[306,369]
            params: Identifier[307,312] name="value"
            body: BlockStatement[314,369]
              body[0]: ExpressionStatement[316,346]
                expression: CallExpression[316,345]
                  callee: MemberExpression[316,327]
                    object: Identifier[316,322] name="events"
                    property: Identifier[323,327] name="push"
                  arguments: BinaryExpression[328,344] operator="==="
                    left: Identifier[328,333] name="value"
                    right: Identifier[338,344] name="Target"
              body[1]: ExpressionStatement[347,367]
                expression: AssignmentExpression[347,366] operator="="
                  left: Identifier[347,352] name="Alias"
                  right: Identifier[355,366] name="Replacement"
        properties[1]: Property[372,436] kind="set"
          key: Identifier[376,384] name="instance"
          value: FunctionExpression[384,436]
            params: Identifier[385,390] name="value"
            body: BlockStatement[392,436]
              body[0]: ExpressionStatement[394,409]
                expression: AssignmentExpression[394,408] operator="="
                  left: Identifier[394,400] name="result"
                  right: Identifier[403,408] name="value"
              body[1]: ExpressionStatement[410,434]
                expression: CallExpression[410,433]
                  callee: MemberExpression[410,421]
                    object: Identifier[410,416] name="events"
                    property: Identifier[417,421] name="push"
                  arguments: Literal[422,432] value="instance" raw="\"instance\""
  body[7]: ExpressionStatement[440,462]
    expression: CallExpression[440,461]
      callee: MemberExpression[440,451]
        object: Identifier[440,446] name="events"
        property: Identifier[447,451] name="push"
      arguments: Literal[452,460] value="before" raw="\"before\""
  body[8]: ExpressionStatement[463,487]
    expression: AssignmentExpression[463,486] operator="="
      left: MemberExpression[463,478]
        object: Identifier[463,466] name="out"
        property: Identifier[467,478] name="Constructor"
      right: Identifier[481,486] name="Alias"
  body[9]: ExpressionStatement[488,547]
    expression: AssignmentExpression[488,546] operator="="
      left: MemberExpression[488,500]
        object: Identifier[488,491] name="out"
        property: Identifier[492,500] name="instance"
      right: NewExpression[503,546]
        callee: Identifier[507,512] name="Alias"
        arguments[0]: CallExpression[513,528]
          callee: Identifier[513,519] name="effect"
          arguments: Literal[520,527] value="first" raw="\"first\""
        arguments[1]: CallExpression[530,545]
          callee: Identifier[530,536] name="effect"
          arguments: Literal[537,544] value="extra" raw="\"extra\""
  body[10]: ExpressionStatement[548,623]
    expression: CallExpression[548,622]
      callee: MemberExpression[548,559]
        object: Identifier[548,555] name="console"
        property: Identifier[556,559] name="log"
      arguments[0]: CallExpression[560,576]
        callee: MemberExpression[560,571]
          object: Identifier[560,566] name="events"
          property: Identifier[567,571] name="join"
        arguments: Literal[572,575] value="," raw="\",\""
      arguments[1]: MemberExpression[578,590]
        object: Identifier[578,584] name="result"
        property: Identifier[585,590] name="value"
      arguments[2]: BinaryExpression[592,621] operator="instanceof"
        left: Identifier[592,598] name="result"
        right: Identifier[610,621] name="Replacement"
```

## prints {"mode":"beautify"}: code

```
var events = [];
function Target(value) {
  events.push("target:" + value);
  this.value = value;
}
function Replacement(value) {
  events.push("replacement:" + value);
  this.value = value;
}
function effect(value) {
  events.push(value);
  return value;
}
var Alias = Target;
var result;
var out = {
  set Constructor(value) {
    events.push(value === Target);
    Alias = Replacement;
  },
  set instance(value) {
    result = value;
    events.push("instance");
  },
};
events.push("before");
out.Constructor = Alias;
out.instance = new Alias(effect("first"), effect("extra"));
console.log(events.join(","), result.value, result instanceof Replacement);
```

## prints {"mode":"minify"}: code

```
var events=[];function Target(value){events.push("target:"+value);this.value=value}function Replacement(value){events.push("replacement:"+value);this.value=value}function effect(value){events.push(value);return value}var Alias=Target;var result;var out={set Constructor(value){events.push(value===Target);Alias=Replacement},set instance(value){result=value;events.push("instance")}};events.push("before");out.Constructor=Alias;out.instance=new Alias(effect("first"),effect("extra"));console.log(events.join(","),result.value,result instanceof Replacement);
```

## prints {"mode":"minify","compress":{"reduce_vars":false},"mangle":false}: code

```
var events=[];function Target(value){events.push("target:"+value),this.value=value}function Replacement(value){events.push("replacement:"+value),this.value=value}function effect(value){return events.push(value),value}var Alias=Target,result,out={set Constructor(value){events.push(value===Target),Alias=Replacement},set instance(value){result=value,events.push("instance")}};events.push("before"),out.Constructor=Alias;out.instance=new Alias(effect("first"),effect("extra")),console.log(events.join(","),result.value,result instanceof Replacement);
```

## prints {"mode":"copy"}: code

```
var events = [];
function Target(value) { events.push("target:" + value); this.value = value; }
function Replacement(value) { events.push("replacement:" + value); this.value = value; }
function effect(value) { events.push(value); return value; }
var Alias = Target;
var result;
var out = {
 set Constructor(value) { events.push(value === Target); Alias = Replacement; },
 set instance(value) { result = value; events.push("instance"); }
};
events.push("before");
out.Constructor = Alias;
out.instance = new Alias(effect("first"), effect("extra"));
console.log(events.join(","), result.value, result instanceof Replacement);

```

## prints {"mode":"minify","compress":{"reduce_vars":false,"sequences":false},"mangle":false}: code

```
var events=[];function Target(value){events.push("target:"+value);this.value=value}function Replacement(value){events.push("replacement:"+value);this.value=value}function effect(value){events.push(value);return value}var Alias=Target,result,out={set Constructor(value){events.push(value===Target);Alias=Replacement},set instance(value){result=value;events.push("instance")}};events.push("before");out.Constructor=Alias;out.instance=new Alias(effect("first"),effect("extra"));console.log(events.join(","),result.value,result instanceof Replacement);
```

## prints {"mode":"minify","compress":{"reduce_vars":false},"mangle":true}: code

```
var events=[];function Target(e){events.push("target:"+e),this.value=e}function Replacement(e){events.push("replacement:"+e),this.value=e}function effect(e){return events.push(e),e}var Alias=Target,result,out={set Constructor(e){events.push(e===Target),Alias=Replacement},set instance(e){result=e,events.push("instance")}};events.push("before"),out.Constructor=Alias;out.instance=new Alias(effect("first"),effect("extra")),console.log(events.join(","),result.value,result instanceof Replacement);
```

## prints {"mode":"minify","compress":{"reduce_vars":false,"sequences":false},"mangle":true}: code

```
var events=[];function Target(e){events.push("target:"+e);this.value=e}function Replacement(e){events.push("replacement:"+e);this.value=e}function effect(e){events.push(e);return e}var Alias=Target,result,out={set Constructor(e){events.push(e===Target);Alias=Replacement},set instance(e){result=e;events.push("instance")}};events.push("before");out.Constructor=Alias;out.instance=new Alias(effect("first"),effect("extra"));console.log(events.join(","),result.value,result instanceof Replacement);
```
