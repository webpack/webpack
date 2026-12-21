## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] .[16,17] name[17,24] =[24,25] function[25,33] ([33,34] )[34,35] {[35,36] return[36,42] string[43,53|44,52]="external" }[53,54] ;[54,55] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: ExpressionStatement[0,55]
    expression: AssignmentExpression[0,54] operator="="
      left: MemberExpression[0,24]
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="Number"
          property: Identifier[7,16] name="prototype"
        property: Identifier[17,24] name="toFixed"
      right: FunctionExpression[25,54]
        body: BlockStatement[35,54]
          body: ReturnStatement[36,53]
            argument: Literal[43,53] value="external" raw="\"external\""
```

## prints {"mode":"beautify"}: code

```
Number.prototype.toFixed = function () {
  return "external";
};
```

## prints {"mode":"minify"}: code

```
Number.prototype.toFixed=function(){return"external"};
```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
Number.prototype.toFixed=function(){return"external"};
```

## prints {"mode":"copy"}: code

```
Number.prototype.toFixed=function(){return "external"};

```
