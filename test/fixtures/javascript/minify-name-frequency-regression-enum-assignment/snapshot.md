## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] new[10,13] name[14,20] ([20,21] string[21,24|22,23]="a" ,[24,25] string[26,29|27,28]="g" )[29,30] ;[30,31] function[32,40] name[41,44] ([44,45] name[45,48] ,[48,49] name[50,51] )[51,52] {[53,54] name[59,62] name[63,64] while[69,74] ([75,76] name[76,77] =[78,79] name[80,81] .[81,82] name[82,86] ([86,87] name[87,90] )[90,91] )[91,92] {[93,94] name[103,110] .[110,111] name[111,114] ([114,115] name[115,116] )[116,117] }[122,123] }[124,125] name[126,129] ([129,130] string[130,137|131,136]="abcda" ,[137,138] name[139,140] )[140,141] end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
  body[0]: VariableDeclaration[0,31] kind="const"
    declarations: VariableDeclarator[6,30]
      id: Identifier[6,7] name="r"
      init: NewExpression[10,30]
        callee: Identifier[14,20] name="RegExp"
        arguments[0]: Literal[21,24] value="a" raw="'a'"
        arguments[1]: Literal[26,29] value="g" raw="'g'"
  body[1]: FunctionDeclaration[32,125]
    id: Identifier[41,44] name="run"
    params[0]: Identifier[45,48] name="str"
    params[1]: Identifier[50,51] name="r"
    body: BlockStatement[53,125]
      body[0]: VariableDeclaration[59,64] kind="let"
        declarations: VariableDeclarator[63,64]
          id: Identifier[63,64] name="m"
      body[1]: WhileStatement[69,123]
        test: AssignmentExpression[76,91] operator="="
          left: Identifier[76,77] name="m"
          right: CallExpression[80,91]
            callee: MemberExpression[80,86]
              object: Identifier[80,81] name="r"
              property: Identifier[82,86] name="exec"
            arguments: Identifier[87,90] name="str"
        body: BlockStatement[93,123]
          body: ExpressionStatement[103,117]
            expression: CallExpression[103,117]
              callee: MemberExpression[103,114]
                object: Identifier[103,110] name="console"
                property: Identifier[111,114] name="log"
              arguments: Identifier[115,116] name="m"
  body[2]: ExpressionStatement[126,141]
    expression: CallExpression[126,141]
      callee: Identifier[126,129] name="run"
      arguments[0]: Literal[130,137] value="abcda" raw="'abcda'"
      arguments[1]: Identifier[139,140] name="r"
```

## prints {"mode":"beautify"}: code

```
const r = new RegExp("a", "g");
function run(str, r) {
  let m;
  while (m = r.exec(str)) {
    console.log(m);
  }
}
run("abcda", r);
```

## prints {"mode":"minify"}: code

```
const r=new RegExp("a","g");function run(str,r){let m;while(m=r.exec(str)){console.log(m)}}run("abcda",r);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
const r=RegExp(`a`,`g`);function run(e,n){let c;for(;c=n.exec(e);)console.log(c)}run(`abcda`,r);
```

## prints {"mode":"copy"}: code

```
const r = new RegExp('a', 'g');
function run(str, r) {
    let m
    while (m = r.exec(str)) {
        console.log(m)
    }
}
run('abcda', r)
```
