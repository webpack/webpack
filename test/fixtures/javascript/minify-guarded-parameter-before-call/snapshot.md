## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] ,[17,18] name[19,25] =[26,27] string[28,38|29,37]="a output" )[38,39] {[40,41] if[46,48] ([49,50] name[50,54] ==/!=/===/!==[55,58] string[59,62|60,61]="b" )[62,63] {[64,65] name[74,80] =[81,82] string[83,93|84,92]="b output" ;[93,94] }[99,100] name[106,113] .[113,114] name[114,117] ([117,118] name[118,124] )[124,125] ;[125,126] }[127,128] name[130,133] ([133,134] string[134,137|135,136]="a" )[137,138] ;[138,139] name[140,143] ([143,144] string[144,147|145,146]="b" )[147,148] ;[148,149] end=150
```

## parses: tree

```
Program[0,150] sourceType="module"
  body[0]: FunctionDeclaration[0,128]
    id: Identifier[9,12] name="run"
    params[0]: Identifier[13,17] name="flag"
    params[1]: AssignmentPattern[19,38]
      left: Identifier[19,25] name="output"
      right: Literal[28,38] value="a output" raw="\"a output\""
    body: BlockStatement[40,128]
      body[0]: IfStatement[46,100]
        test: BinaryExpression[50,62] operator="==="
          left: Identifier[50,54] name="flag"
          right: Literal[59,62] value="b" raw="\"b\""
        consequent: BlockStatement[64,100]
          body: ExpressionStatement[74,94]
            expression: AssignmentExpression[74,93] operator="="
              left: Identifier[74,80] name="output"
              right: Literal[83,93] value="b output" raw="\"b output\""
      body[1]: ExpressionStatement[106,126]
        expression: CallExpression[106,125]
          callee: MemberExpression[106,117]
            object: Identifier[106,113] name="console"
            property: Identifier[114,117] name="log"
          arguments: Identifier[118,124] name="output"
  body[1]: ExpressionStatement[130,139]
    expression: CallExpression[130,138]
      callee: Identifier[130,133] name="run"
      arguments: Literal[134,137] value="a" raw="\"a\""
  body[2]: ExpressionStatement[140,149]
    expression: CallExpression[140,148]
      callee: Identifier[140,143] name="run"
      arguments: Literal[144,147] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
function run(flag, output = "a output") {
  if (flag === "b") {
    output = "b output";
  }

  console.log(output);
}

run("a");
run("b");
```

## prints {"mode":"minify"}: code

```
function run(flag,output="a output"){if(flag==="b"){output="b output"}console.log(output)}run("a");run("b");
```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":false}: code

```
function run(flag,output="a output"){flag==="b"&&(output="b output"),console.log(output)}run("a"),run("b");
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
function run(u,n=`a output`){u===`b`&&(n=`b output`),console.log(n)}run(`a`),run(`b`);
```

## prints {"mode":"copy"}: code

```
function run(flag, output = "a output") {
    if (flag === "b") {
        output = "b output";
    }

    console.log(output);
}

run("a");
run("b");

```
