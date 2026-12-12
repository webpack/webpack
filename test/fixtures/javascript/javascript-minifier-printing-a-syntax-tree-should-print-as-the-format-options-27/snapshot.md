## tokenizes: tokens

```
name[0,1] =[2,3] name[4,10] ([10,11] string[11,21|12,20]="</script" )[21,22] ;[22,23] name[24,25] =[26,27] string[28,34|29,33]="<!--" +/-[35,36] string[37,45|38,44]="\\<!--" +/-[46,47] string[48,59|49,58]="</script>" +/-[60,61] string[62,67|63,66]="-->" end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,22] operator="="
      left: Identifier[0,1] name="x"
      right: CallExpression[4,22]
        callee: Identifier[4,10] name="RegExp"
        arguments: Literal[11,21] value="</script" raw="'</script'"
  body[1]: ExpressionStatement[24,67]
    expression: AssignmentExpression[24,67] operator="="
      left: Identifier[24,25] name="y"
      right: BinaryExpression[28,67] operator="+"
        left: BinaryExpression[28,59] operator="+"
          left: BinaryExpression[28,45] operator="+"
            left: Literal[28,34] value="<!--" raw="'<!--'"
            right: Literal[37,45] value="\\<!--" raw="'\\\\<!--'"
          right: Literal[48,59] value="</script>" raw="'</script>'"
        right: Literal[62,67] value="-->" raw="'-->'"
```

## prints {"mode":"beautify"}: code

```
x = RegExp("</script");
y = "\x3c!--" + "\\\x3c!--" + "<\/script>" + "--\x3e";
```

## prints {"mode":"minify"}: code

```
x=RegExp("</script");y="\x3c!--"+"\\\x3c!--"+"<\/script>"+"--\x3e";
```

## prints {"mode":"minify","compress":{}}: code

```
x=RegExp("</script"),y="\x3c!--\\\x3c!--<\/script>--\x3e";
```

## prints {"mode":"copy"}: code

```
x = RegExp('</script'); y = '<!--' + '\\<!--' + '</script>' + '-->'
```
