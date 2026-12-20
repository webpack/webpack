## tokenizes: tokens

```
length 731, sha256 1d90ebf40cc033cd
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[15,23] name[24,29] ([29,30] name[30,35] )[35,36] {[37,38] return[39,45] name[46,51] +/-[52,53] num[54,55] ;[55,56] }[57,58] function[59,67] nam
…
,158] }[159,160] name[161,168] .[168,169] name[169,172] ([172,173] name[173,178] ([178,179] num[179,180] )[180,181] )[181,182] ;[182,183] }[184,185] )[185,186] ([186,187] )[187,188] ;[188,189] end=189
```

## parses: tree

```
length 2065, sha256 c4ed63822ecab79a
Program[0,189] sourceType="module"
  body: ExpressionStatement[0,189]
    expression: CallExpression[0,188]
      callee: FunctionExpression[1,185]
        body: BlockStatement[13,185]
          body[
…
ty: Identifier[169,172] name="log"
              arguments: CallExpression[173,181]
                callee: Identifier[173,178] name="step2"
                arguments: Literal[179,180] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function step0(value) {
      return value + 0;
    }
    function step1(value) {
      return step0(value) + 1;
    }
    function step2(value) {
      return step1(value) + 2;
    }
    console.log(step2(1));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function step0(value){return value+0}function step1(value){return step0(value)+1}function step2(value){return step1(value)+2}console.log(step2(1))})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(4);
```

## prints {"mode":"copy"}: code

```
(function () {
function step0(value) { return value + 0; }
function step1(value) { return step0(value) + 1; }
function step2(value) { return step1(value) + 2; }
console.log(step2(1));
})();
```
