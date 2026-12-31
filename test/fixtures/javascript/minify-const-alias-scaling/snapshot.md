## tokenizes: tokens

```
length 1289, sha256 7a22b4015f2cde85
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[15,18] name[19,22] =[23,24] [[25,26] ][26,27] ;[27,28] function[29,37] name[38,42] ([42,43] name[43,48] )[48,49] {[50,51] name[52,55] .[55,56] name[
…
296] .[296,297] name[297,300] ([300,301] name[301,305] .[305,306] name[306,315] ([315,316] name[316,319] )[319,320] )[320,321] ;[321,322] }[323,324] )[324,325] ([325,326] )[326,327] ;[327,328] end=328
```

## parses: tree

```
length 4292, sha256 de09cc3d00498317
Program[0,328] sourceType="module"
  body: ExpressionStatement[0,328]
    expression: CallExpression[0,327]
      callee: FunctionExpression[1,324]
        body: BlockStatement[13,324]
          body[
…
Expression[301,315]
                  object: Identifier[301,305] name="JSON"
                  property: Identifier[306,315] name="stringify"
                arguments: Identifier[316,319] name="log"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var log = [];
    function make(value) {
      log.push(value);
      return { value: value };
    }
    const value0 = make(0);
    const value1 = make(1);
    const value2 = make(2);
    const alias0 = value0;
    let alias1 = value1;
    const alias2 = value2;
    log.push(alias0);
    log.push(alias1);
    log.push(alias2);
    console.log(JSON.stringify(log));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var log=[];function make(value){log.push(value);return{value:value}}const value0=make(0);const value1=make(1);const value2=make(2);const alias0=value0;let alias1=value1;const alias2=value2;log.push(alias0);log.push(alias1);log.push(alias2);console.log(JSON.stringify(log))})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){var log=[];function make(value){return log.push(value),{value:value}}let value0=make(0),value1=make(1),value2=make(2);log.push(value0),log.push(value1),log.push(value2),console.log(JSON.stringify(log))}();
```

## prints {"mode":"copy"}: code

```
(function () {
var log = [];
function make(value) { log.push(value); return { value: value }; }
const value0 = make(0);
const value1 = make(1);
const value2 = make(2);
const alias0 = value0;
let alias1 = value1;
const alias2 = value2;
log.push(alias0);
log.push(alias1);
log.push(alias2);
console.log(JSON.stringify(log));
})();
```
