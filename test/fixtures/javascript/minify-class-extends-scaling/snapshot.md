## tokenizes: tokens

```
length 781, sha256 ec205eb43ecb5ead
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] class[15,20] name[21,27] extends[28,35] name[36,42] {[43,44] name[45,52] ([52,53] )[53,54] {[55,56] return[57,63] num[64,65] ;[65,66] }[67,68] }[69,70] 
…
191,194] ([194,195] new[195,198] name[199,205] ([205,206] )[206,207] .[207,208] name[208,215] ([215,216] )[216,217] )[217,218] ;[218,219] }[220,221] )[221,222] ([222,223] )[223,224] ;[224,225] end=225
```

## parses: tree

```
length 2254, sha256 faa4ab23f515d8f7
Program[0,225] sourceType="module"
  body: ExpressionStatement[0,225]
    expression: CallExpression[0,224]
      callee: FunctionExpression[1,221]
        body: BlockStatement[13,221]
          body[
…
 MemberExpression[195,215]
                  object: NewExpression[195,207]
                    callee: Identifier[199,205] name="Class2"
                  property: Identifier[208,215] name="method0"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    class Class0 extends Object {
      method0() {
        return 0;
      }
    }
    class Class1 extends Class0 {
      method1() {
        return 1;
      }
    }
    class Class2 extends Class1 {
      method2() {
        return 2;
      }
    }
    console.log((new Class2()).method0());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){class Class0 extends Object{method0(){return 0}}class Class1 extends Class0{method1(){return 1}}class Class2 extends Class1{method2(){return 2}}console.log((new Class2).method0())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
{class Class0 extends Object{method0(){return 0}}class Class1 extends Class0{method1(){return 1}}class Class2 extends Class1{method2(){return 2}}console.log((new Class2).method0())}
```

## prints {"mode":"copy"}: code

```
(function () {
class Class0 extends Object { method0() { return 0; } }
class Class1 extends Class0 { method1() { return 1; } }
class Class2 extends Class1 { method2() { return 2; } }
console.log(new Class2().method0());
})();
```
