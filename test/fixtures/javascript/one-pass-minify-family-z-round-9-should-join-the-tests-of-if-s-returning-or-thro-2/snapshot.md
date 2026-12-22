## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] ;[18,19] if[19,21] ([21,22] name[22,23] =[23,24] name[24,25] ([25,26] )[26,27] )[27,28] return[28,34] name[35,36] .[36,37] name[37,42] ;[42,43] if[43,45] ([45,46] name[46,47] )[47,48] return[48,54] name[55,56] .[56,57] name[57,62] ;[62,63] return[63,69] name[70,71] ([71,72] )[72,73] }[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: FunctionDeclaration[0,74]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,74]
      body[0]: VariableDeclaration[13,19] kind="var"
        declarations: VariableDeclarator[17,18]
          id: Identifier[17,18] name="x"
      body[1]: IfStatement[19,43]
        test: AssignmentExpression[22,27] operator="="
          left: Identifier[22,23] name="x"
          right: CallExpression[24,27]
            callee: Identifier[24,25] name="g"
        consequent: ReturnStatement[28,43]
          argument: MemberExpression[35,42]
            object: Identifier[35,36] name="o"
            property: Identifier[37,42] name="value"
      body[2]: IfStatement[43,63]
        test: Identifier[46,47] name="c"
        consequent: ReturnStatement[48,63]
          argument: MemberExpression[55,62]
            object: Identifier[55,56] name="o"
            property: Identifier[57,62] name="value"
      body[3]: ReturnStatement[63,73]
        argument: CallExpression[70,73]
          callee: Identifier[70,71] name="d"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var x;
  if (x = g()) return o.value;
  if (c) return o.value;
  return d();
}
```

## prints {"mode":"minify"}: code

```
function f(){var x;if(x=g())return o.value;if(c)return o.value;return d()}
```

## prints {"mode":"copy"}: code

```
function f(){var x;if(x=g())return o.value;if(c)return o.value;return d()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){return g()||c?o.value:d()}
```
