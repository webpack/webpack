## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] ==/!=/===/!==[20,23] num[23,24] )[24,25] return[25,31] false[32,37] ;[37,38] return[38,44] name[45,46] .[46,47] name[47,53] }[53,54] function[54,62] name[63,64] ([64,65] name[65,66] ,[66,67] name[67,68] )[68,69] {[69,70] if[70,72] ([72,73] name[73,74] </>/<=/>=[74,75] num[75,76] )[76,77] return[77,83] name[84,85] .[85,86] name[86,92] ;[92,93] return[93,99] true[100,104] }[104,105] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: FunctionDeclaration[0,54]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="t"
    params[1]: Identifier[13,14] name="e"
    body: BlockStatement[15,54]
      body[0]: IfStatement[16,38]
        test: BinaryExpression[19,24] operator="==="
          left: Identifier[19,20] name="t"
          right: Literal[23,24] value=0 raw="0"
        consequent: ReturnStatement[25,38]
          argument: Literal[32,37] value=false raw="false"
      body[1]: ReturnStatement[38,53]
        argument: MemberExpression[45,53]
          object: Identifier[45,46] name="e"
          property: Identifier[47,53] name="length"
  body[1]: FunctionDeclaration[54,105]
    id: Identifier[63,64] name="g"
    params[0]: Identifier[65,66] name="t"
    params[1]: Identifier[67,68] name="e"
    body: BlockStatement[69,105]
      body[0]: IfStatement[70,93]
        test: BinaryExpression[73,76] operator=">"
          left: Identifier[73,74] name="t"
          right: Literal[75,76] value=1 raw="1"
        consequent: ReturnStatement[77,93]
          argument: MemberExpression[84,92]
            object: Identifier[84,85] name="e"
            property: Identifier[86,92] name="length"
      body[1]: ReturnStatement[93,104]
        argument: Literal[100,104] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function f(t, e) {
  if (t === 0) return false;
  return e.length;
}
function g(t, e) {
  if (t > 1) return e.length;
  return true;
}
```

## prints {"mode":"minify"}: code

```
function f(t,e){if(t===0)return false;return e.length}function g(t,e){if(t>1)return e.length;return true}
```

## prints {"mode":"copy"}: code

```
function f(t,e){if(t===0)return false;return e.length}function g(t,e){if(t>1)return e.length;return true}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(t,e){return t!==0&&e.length}function g(t,e){return!(t>1)||e.length}
```
